import type { CurationResult, RoadmapInput } from "./roadmap-curation"

type AiProvider = "gemini" | "openai" | "groq" | "none"

export interface RoadmapDraftResult {
  provider: AiProvider
  model: string
  data: unknown
}

function resolveProvider(): AiProvider {
  const configured = process.env.AI_PROVIDER?.trim().toLowerCase()
  if (configured === "gemini" || configured === "openai" || configured === "groq") return configured
  if (process.env.GEMINI_API_KEY) return "gemini"
  if (process.env.OPENAI_API_KEY) return "openai"
  if (process.env.GROQ_API_KEY) return "groq"
  return "none"
}

function parseJsonObject(text: string): unknown {
  const cleaned = text
    .trim()
    .replace(/^```json\s*/i, "")
    .replace(/^```\s*/i, "")
    .replace(/```$/i, "")
    .trim()

  try {
    return JSON.parse(cleaned)
  } catch {
    const match = cleaned.match(/\{[\s\S]*\}/)
    if (!match) throw new Error("No JSON object found in model response")
    return JSON.parse(match[0])
  }
}

function buildPrompt(input: RoadmapInput, curation: CurationResult): string {
  const evidence = curation.phases.map((phase) => ({
    phase: phase.phase,
    phaseId: phase.id,
    skills: phase.skills,
    projectIdeas: phase.projectIdeas,
    resources: phase.resources.map((resource) => ({
      title: resource.title,
      type: resource.type,
      url: resource.url,
      source: resource.source,
      description: resource.description,
      skills: resource.skills,
      level: resource.level,
      cost: resource.cost,
      estimatedTime: resource.estimatedTime,
    })),
  }))

  return `You are creating a career roadmap for one exact job. Use the job description and resource evidence below.

TARGET JOB
Role: ${input.role}
Company: ${input.company}
Experience level: ${input.experienceLevel || "mid-level"}
Current skills: ${input.currentSkills || "Not provided"}
Resume profile: ${input.resumeProfile || input.resumeText || "No resume provided"}
Career goals: ${input.careerGoals || "Land this role"}

JOB DESCRIPTION
${input.jobDescription}

RESOURCE EVIDENCE
${JSON.stringify(evidence, null, 2)}

Return JSON only using this exact shape:
{
  "title": "${input.title}",
  "company": "${input.company}",
  "role": "${input.role}",
  "timeline": "10-16 weeks",
  "overview": "Specific summary of how this roadmap maps to the job.",
  "phases": [
    {
      "phase": "Role Requirements and Skill Gap",
      "duration": "1-2 weeks",
      "description": "Specific work for this phase.",
      "skills": ["Skill"],
      "milestones": ["Actionable milestone 1", "Actionable milestone 2", "Actionable milestone 3", "Actionable milestone 4"],
      "projectIdeas": [
        {
          "title": "Project title",
          "description": "What the candidate should build and why it matters for the target job",
          "difficulty": "beginner | intermediate | advanced",
          "deliverables": ["Live demo", "GitHub repo", "Case study"],
          "skills": ["Skill"]
        }
      ],
      "resources": [
        {
          "title": "Must exactly match a title from RESOURCE EVIDENCE",
          "type": "video | article | project | certification",
          "description": "How this resource helps this phase",
          "url": "Must exactly match a URL from RESOURCE EVIDENCE"
        }
      ]
    }
  ],
  "keySkills": ["Skill"],
  "recommendations": ["Specific recommendation"]
}

Hard rules:
- Use exactly seven phases, in this order: Candidate Profile and Goal Alignment, Role Requirements and Skill Gap, Core Skill Foundation, Tools, Workflow, and Production Practice, Portfolio Project Buildout, Advanced Specialization and Differentiation, Interview and Application Readiness.
- Each phase must have 4 to 5 milestones.
- Each phase must have 1 to 3 concrete projectIdeas that teach the user what to build and what to submit.
- Do not invent URLs. Every resource URL must be copied exactly from RESOURCE EVIDENCE.
- Do not repeat a resource URL across phases.
- Avoid generic advice. Every milestone should reflect the target role, company, job description, or detected skills.
- Keep resources phase-specific: foundations resources do not belong in interview prep unless they directly support interviews.
- If evidence is insufficient for a phase, leave resources sparse; the server will fill from curated evidence.`
}

async function fetchWithTimeout(url: string, init: RequestInit, timeoutMs: number): Promise<Response> {
  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), timeoutMs)

  try {
    return await fetch(url, {
      ...init,
      signal: controller.signal,
    })
  } finally {
    clearTimeout(timeout)
  }
}

async function callGemini(prompt: string): Promise<RoadmapDraftResult> {
  const apiKey = process.env.GEMINI_API_KEY
  if (!apiKey) throw new Error("GEMINI_API_KEY is not configured")

  const model = process.env.GEMINI_MODEL || "gemini-2.5-flash-lite"
  const timeoutMs = Number(process.env.AI_GENERATION_TIMEOUT_MS || 45000)
  const response = await fetchWithTimeout(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": apiKey,
      },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          responseMimeType: "application/json",
          temperature: 0.2,
          maxOutputTokens: 7500,
        },
      }),
    },
    timeoutMs,
  )

  if (!response.ok) {
    const errorText = await response.text()
    throw new Error(`Gemini generation failed: ${response.status} ${errorText.slice(0, 200)}`)
  }

  const data = (await response.json()) as {
    candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>
  }
  const text = data.candidates?.[0]?.content?.parts?.map((part) => part.text || "").join("\n") || ""
  if (!text.trim()) throw new Error("Gemini returned an empty response")

  return { provider: "gemini", model, data: parseJsonObject(text) }
}

async function callOpenAI(prompt: string): Promise<RoadmapDraftResult> {
  const apiKey = process.env.OPENAI_API_KEY
  if (!apiKey) throw new Error("OPENAI_API_KEY is not configured")

  const model = process.env.OPENAI_MODEL || "gpt-5.4-mini"
  const timeoutMs = Number(process.env.AI_GENERATION_TIMEOUT_MS || 45000)
  const response = await fetchWithTimeout(
    "https://api.openai.com/v1/chat/completions",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        messages: [
          {
            role: "system",
            content:
              "You generate strict JSON career roadmaps. You never invent resource URLs and you only use provided evidence.",
          },
          { role: "user", content: prompt },
        ],
        response_format: { type: "json_object" },
        max_completion_tokens: 7500,
      }),
    },
    timeoutMs,
  )

  if (!response.ok) {
    const errorText = await response.text()
    throw new Error(`OpenAI generation failed: ${response.status} ${errorText.slice(0, 200)}`)
  }

  const data = (await response.json()) as { choices?: Array<{ message?: { content?: string } }> }
  const text = data.choices?.[0]?.message?.content || ""
  if (!text.trim()) throw new Error("OpenAI returned an empty response")

  return { provider: "openai", model, data: parseJsonObject(text) }
}

async function callGroq(prompt: string): Promise<RoadmapDraftResult> {
  const apiKey = process.env.GROQ_API_KEY
  if (!apiKey) throw new Error("GROQ_API_KEY is not configured")

  const model = process.env.GROQ_MODEL || "llama-3.3-70b-versatile"
  const timeoutMs = Number(process.env.AI_GENERATION_TIMEOUT_MS || 45000)
  const response = await fetchWithTimeout(
    "https://api.groq.com/openai/v1/chat/completions",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        messages: [
          {
            role: "system",
            content:
              "You generate strict JSON career roadmaps. You never invent resource URLs and you only use provided evidence.",
          },
          { role: "user", content: prompt },
        ],
        response_format: { type: "json_object" },
        temperature: 0.2,
        max_tokens: 7500,
      }),
    },
    timeoutMs,
  )

  if (!response.ok) {
    const errorText = await response.text()
    throw new Error(`Groq generation failed: ${response.status} ${errorText.slice(0, 200)}`)
  }

  const data = (await response.json()) as { choices?: Array<{ message?: { content?: string } }> }
  const text = data.choices?.[0]?.message?.content || ""
  if (!text.trim()) throw new Error("Groq returned an empty response")

  return { provider: "groq", model, data: parseJsonObject(text) }
}

export async function generateRoadmapDraft(input: RoadmapInput, curation: CurationResult): Promise<RoadmapDraftResult> {
  const provider = resolveProvider()
  const prompt = buildPrompt(input, curation)

  if (provider === "gemini") return callGemini(prompt)
  if (provider === "openai") return callOpenAI(prompt)
  if (provider === "groq") return callGroq(prompt)

  return {
    provider: "none",
    model: "deterministic-fallback",
    data: null,
  }
}
