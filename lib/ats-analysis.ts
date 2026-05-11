type AiProvider = "gemini" | "openai" | "groq" | "none"

export interface AtsAnalysisInput {
  role: string
  company?: string
  jobDescription: string
  resumeText: string
}

interface KeywordItem {
  keyword: string
  importance?: "high" | "medium" | "low"
  evidence?: string
  whyItMatters?: string
  suggestedPlacement?: string
}

interface RecommendationItem {
  section: string
  priority: "high" | "medium" | "low"
  currentIssue: string
  suggestedRewrite: string
  keywordsToAdd: string[]
}

export interface AtsAnalysisResult {
  provider: AiProvider
  model: string
  atsScore: number
  matchLevel: "low" | "moderate" | "strong" | "excellent"
  summary: string
  keywordAnalysis: {
    matched: KeywordItem[]
    missing: KeywordItem[]
    weak: KeywordItem[]
  }
  strengths: Array<{
    title: string
    evidence: string
    whyItMatters: string
  }>
  weakPoints: Array<{
    title: string
    issue: string
    fix: string
  }>
  changeRecommendations: RecommendationItem[]
  rewrittenBullets: Array<{
    targetSection: string
    after: string
    keywords: string[]
  }>
  atsChecks: Array<{
    label: string
    status: "pass" | "needs-work" | "missing"
    note: string
  }>
  recruiterNotes: string[]
  nextSteps: string[]
  warnings?: string[]
}

const STOPWORDS = new Set([
  "about",
  "above",
  "after",
  "again",
  "against",
  "all",
  "also",
  "and",
  "any",
  "are",
  "as",
  "at",
  "be",
  "because",
  "been",
  "between",
  "both",
  "but",
  "by",
  "can",
  "candidate",
  "company",
  "could",
  "day",
  "for",
  "from",
  "has",
  "have",
  "how",
  "including",
  "in",
  "into",
  "is",
  "job",
  "need",
  "more",
  "must",
  "new",
  "not",
  "of",
  "on",
  "or",
  "our",
  "role",
  "should",
  "team",
  "that",
  "the",
  "their",
  "this",
  "to",
  "using",
  "we",
  "with",
  "work",
  "experience",
  "will",
  "you",
  "your",
])

const SKILL_PATTERNS = [
  "a/b testing",
  "account management",
  "agile",
  "analytics",
  "api",
  "automation",
  "aws",
  "azure",
  "business intelligence",
  "ci/cd",
  "cloud",
  "communication",
  "customer success",
  "dashboard",
  "data analysis",
  "data visualization",
  "docker",
  "excel",
  "fastapi",
  "figma",
  "firebase",
  "flask",
  "forecasting",
  "gcp",
  "genai",
  "git",
  "go-to-market",
  "graphql",
  "java",
  "javascript",
  "kpi",
  "kubernetes",
  "langchain",
  "leadership",
  "llm",
  "machine learning",
  "marketing",
  "next.js",
  "node.js",
  "operations",
  "postgresql",
  "power bi",
  "product management",
  "project management",
  "python",
  "react",
  "reporting",
  "roadmap",
  "sales",
  "sql",
  "stakeholder",
  "strategy",
  "supabase",
  "tableau",
  "typescript",
  "user research",
]

function clean(value: unknown): string {
  return typeof value === "string" ? value.trim() : ""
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

function normalizeText(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9+#./\s-]/g, " ")
}

function countKeyword(text: string, keyword: string): number {
  const escaped = keyword.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
  const suffix = /^[a-z0-9+-]+$/i.test(keyword) ? "s?" : ""
  const matches = normalizeText(text).match(new RegExp(`\\b${escaped}${suffix}\\b`, "gi"))
  return matches?.length || 0
}

function sentenceFor(text: string, keyword: string): string {
  const sentences = text
    .replace(/\s+/g, " ")
    .split(/(?<=[.!?])\s+/)
    .map((sentence) => sentence.trim())
    .filter(Boolean)
  const normalizedKeyword = normalizeText(keyword)
  return (
    sentences.find((sentence) => normalizeText(sentence).includes(normalizedKeyword))?.slice(0, 220) ||
    "Keyword appears in the resume, but the evidence should be made more explicit."
  )
}

function topTerms(text: string): string[] {
  const words = normalizeText(text)
    .split(/\s+/)
    .map((word) => word.trim().replace(/^[^a-z0-9+#]+|[^a-z0-9+#]+$/gi, ""))
    .filter((word) => word.length > 2 && !STOPWORDS.has(word) && !/^\d+$/.test(word))

  const counts = new Map<string, number>()
  words.forEach((word) => counts.set(word, (counts.get(word) || 0) + 1))

  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 24)
    .map(([word]) => word)
}

function extractKeywords(jobDescription: string): string[] {
  const normalizedJob = normalizeText(jobDescription)
  const detected = SKILL_PATTERNS.filter((skill) => normalizedJob.includes(normalizeText(skill)))
  const terms = topTerms(jobDescription)
  return [...new Set([...detected, ...terms])].slice(0, 32)
}

function scoreToLevel(score: number): AtsAnalysisResult["matchLevel"] {
  if (score >= 85) return "excellent"
  if (score >= 70) return "strong"
  if (score >= 50) return "moderate"
  return "low"
}

function clampScore(value: unknown): number {
  const score = typeof value === "number" ? value : Number(value)
  if (!Number.isFinite(score)) return 0
  return Math.max(0, Math.min(100, Math.round(score)))
}

function toArray<T>(value: unknown): T[] {
  return Array.isArray(value) ? (value.filter(Boolean) as T[]) : []
}

function fallbackAnalysis(input: AtsAnalysisInput, warnings: string[] = []): AtsAnalysisResult {
  const keywords = extractKeywords(input.jobDescription)
  const matched = keywords.filter((keyword) => countKeyword(input.resumeText, keyword) > 0)
  const missing = keywords.filter((keyword) => !matched.includes(keyword))
  const quantifiedEvidence = /\b\d+[%$kKmM]?\b/.test(input.resumeText)
  const resumeLength = input.resumeText.split(/\s+/).filter(Boolean).length
  const keywordScore = keywords.length ? Math.round((matched.length / keywords.length) * 58) : 24
  const evidenceScore = quantifiedEvidence ? 12 : 3
  const lengthScore = resumeLength >= 350 && resumeLength <= 1100 ? 12 : 6
  const score = Math.min(92, 22 + keywordScore + evidenceScore + lengthScore)

  return {
    provider: "none",
    model: "deterministic-ats-fallback",
    atsScore: score,
    matchLevel: scoreToLevel(score),
    summary: `This resume currently matches ${matched.length} of ${keywords.length || "the"} detected job keywords. The fastest score lift will come from adding missing high-value terms naturally into experience bullets and proving impact with numbers.`,
    keywordAnalysis: {
      matched: matched.slice(0, 14).map((keyword) => ({
        keyword,
        importance: "high",
        evidence: sentenceFor(input.resumeText, keyword),
      })),
      missing: missing.slice(0, 14).map((keyword, index) => ({
        keyword,
        importance: index < 6 ? "high" : "medium",
        whyItMatters: `The job description references ${keyword}, but the resume does not clearly show it.`,
        suggestedPlacement: "Add it to a relevant experience bullet, skills line, or project summary only if it is truthful.",
      })),
      weak: matched.slice(0, 8).map((keyword) => ({
        keyword,
        importance: "medium",
        evidence: sentenceFor(input.resumeText, keyword),
        whyItMatters: "The keyword is present, but ATS and recruiters benefit from stronger context and outcome evidence.",
        suggestedPlacement: "Rewrite one bullet to show what you did, the tool or skill used, and the measurable result.",
      })),
    },
    strengths: [
      {
        title: "Some role keywords are already present",
        evidence: matched.slice(0, 6).join(", ") || "The resume includes baseline career information.",
        whyItMatters: "ATS systems reward relevant language when it is tied to real experience.",
      },
      {
        title: quantifiedEvidence ? "Impact metrics are present" : "Resume can be improved with measurable proof",
        evidence: quantifiedEvidence
          ? "The resume includes numeric evidence."
          : "Few clear numeric outcomes were detected.",
        whyItMatters: "Measured outcomes make the resume more credible for recruiters and hiring managers.",
      },
    ],
    weakPoints: [
      {
        title: "Missing job-specific keywords",
        issue: missing.slice(0, 8).join(", ") || "No major missing keywords detected.",
        fix: "Add truthful missing keywords in the context of projects, tools, deliverables, and business outcomes.",
      },
      {
        title: "Bullets need stronger proof",
        issue: "Several resume claims may be too broad for a specific job match.",
        fix: "Use action, tool, scope, and result in each rewrite.",
      },
    ],
    changeRecommendations: [
      {
        section: "Professional Summary",
        priority: "high",
        currentIssue: "The summary may not mirror the target job closely enough.",
        suggestedRewrite: `Rewrite the summary to name the target role, 3-4 relevant skills, and one measurable result aligned to ${input.role || "the role"}.`,
        keywordsToAdd: missing.slice(0, 5),
      },
      {
        section: "Experience",
        priority: "high",
        currentIssue: "Experience bullets need clearer job-description alignment.",
        suggestedRewrite: "For each major bullet, include the business problem, skill/tool used, action taken, and quantified outcome.",
        keywordsToAdd: [...matched.slice(0, 3), ...missing.slice(0, 3)].filter(Boolean),
      },
      {
        section: "Skills",
        priority: "medium",
        currentIssue: "The skills section should reflect the job description without keyword stuffing.",
        suggestedRewrite: "Group skills by category and include only tools or competencies you can defend in an interview.",
        keywordsToAdd: missing.slice(0, 8),
      },
    ],
    rewrittenBullets: [
      {
        targetSection: "Experience",
        after: `Built or improved ${input.role || "role"}-relevant workflows using ${[...matched, ...missing].slice(0, 3).join(", ") || "target skills"}, producing measurable improvements in quality, speed, or stakeholder outcomes.`,
        keywords: [...matched, ...missing].slice(0, 5),
      },
    ],
    atsChecks: [
      {
        label: "Keyword alignment",
        status: missing.length <= matched.length ? "pass" : "needs-work",
        note: `${matched.length} matched and ${missing.length} missing target keywords detected.`,
      },
      {
        label: "Quantified impact",
        status: quantifiedEvidence ? "pass" : "needs-work",
        note: quantifiedEvidence ? "Numbers were detected." : "Add metrics such as %, $, time saved, volume, or scale.",
      },
      {
        label: "Resume length",
        status: resumeLength >= 350 && resumeLength <= 1100 ? "pass" : "needs-work",
        note: `${resumeLength} words detected. Keep most resumes concise and role-focused.`,
      },
    ],
    recruiterNotes: [
      "Make the first third of the resume reflect the exact role.",
      "Avoid adding keywords unless they are supported by real experience.",
      "Rewrite bullets so a recruiter can see scope, tools, and outcome quickly.",
    ],
    nextSteps: [
      "Add the top missing keywords where they are truthful.",
      "Rewrite 3-5 bullets using measurable outcomes.",
      "Re-run the score after editing the resume.",
    ],
    warnings,
  }
}

function normalizeKeywordItems(value: unknown): KeywordItem[] {
  return toArray<Record<string, unknown>>(value).slice(0, 18).map((item) => ({
    keyword: clean(item.keyword),
    importance: normalizeImportance(item.importance),
    evidence: clean(item.evidence),
    whyItMatters: clean(item.whyItMatters),
    suggestedPlacement: clean(item.suggestedPlacement),
  })).filter((item) => item.keyword)
}

function normalizeImportance(value: unknown): KeywordItem["importance"] {
  return value === "high" || value === "medium" || value === "low" ? value : "medium"
}

function normalizePriority(value: unknown): RecommendationItem["priority"] {
  return value === "high" || value === "medium" || value === "low" ? value : "medium"
}

function normalizeAtsStatus(value: unknown): "pass" | "needs-work" | "missing" {
  return value === "pass" || value === "needs-work" || value === "missing" ? value : "needs-work"
}

function normalizeAnalysis(
  raw: unknown,
  input: AtsAnalysisInput,
  provider: AiProvider,
  model: string,
  warnings: string[] = [],
): AtsAnalysisResult {
  const fallback = fallbackAnalysis(input, warnings)
  const data = raw && typeof raw === "object" ? (raw as Record<string, unknown>) : {}
  const keywordAnalysis =
    data.keywordAnalysis && typeof data.keywordAnalysis === "object"
      ? (data.keywordAnalysis as Record<string, unknown>)
      : {}

  const score = clampScore(data.atsScore ?? fallback.atsScore)
  const normalized: AtsAnalysisResult = {
    ...fallback,
    provider,
    model,
    atsScore: score || fallback.atsScore,
    matchLevel:
      data.matchLevel === "low" || data.matchLevel === "moderate" || data.matchLevel === "strong" || data.matchLevel === "excellent"
        ? data.matchLevel
        : scoreToLevel(score || fallback.atsScore),
    summary: clean(data.summary) || fallback.summary,
    keywordAnalysis: {
      matched: normalizeKeywordItems(keywordAnalysis.matched).length
        ? normalizeKeywordItems(keywordAnalysis.matched)
        : fallback.keywordAnalysis.matched,
      missing: normalizeKeywordItems(keywordAnalysis.missing).length
        ? normalizeKeywordItems(keywordAnalysis.missing)
        : fallback.keywordAnalysis.missing,
      weak: normalizeKeywordItems(keywordAnalysis.weak).length
        ? normalizeKeywordItems(keywordAnalysis.weak)
        : fallback.keywordAnalysis.weak,
    },
    strengths: toArray<Record<string, unknown>>(data.strengths).slice(0, 8).map((item) => ({
      title: clean(item.title),
      evidence: clean(item.evidence),
      whyItMatters: clean(item.whyItMatters),
    })).filter((item) => item.title) || fallback.strengths,
    weakPoints: toArray<Record<string, unknown>>(data.weakPoints).slice(0, 8).map((item) => ({
      title: clean(item.title),
      issue: clean(item.issue),
      fix: clean(item.fix),
    })).filter((item) => item.title) || fallback.weakPoints,
    changeRecommendations: toArray<Record<string, unknown>>(data.changeRecommendations).slice(0, 10).map((item) => ({
      section: clean(item.section) || "Resume",
      priority: normalizePriority(item.priority),
      currentIssue: clean(item.currentIssue),
      suggestedRewrite: clean(item.suggestedRewrite),
      keywordsToAdd: toArray<string>(item.keywordsToAdd).map(clean).filter(Boolean).slice(0, 8),
    })).filter((item) => item.currentIssue || item.suggestedRewrite) || fallback.changeRecommendations,
    rewrittenBullets: toArray<Record<string, unknown>>(data.rewrittenBullets).slice(0, 8).map((item) => ({
      targetSection: clean(item.targetSection) || "Experience",
      after: clean(item.after),
      keywords: toArray<string>(item.keywords).map(clean).filter(Boolean).slice(0, 8),
    })).filter((item) => item.after) || fallback.rewrittenBullets,
    atsChecks: toArray<Record<string, unknown>>(data.atsChecks).slice(0, 8).map((item) => ({
      label: clean(item.label),
      status: normalizeAtsStatus(item.status),
      note: clean(item.note),
    })).filter((item) => item.label) || fallback.atsChecks,
    recruiterNotes: toArray<string>(data.recruiterNotes).map(clean).filter(Boolean).slice(0, 8),
    nextSteps: toArray<string>(data.nextSteps).map(clean).filter(Boolean).slice(0, 8),
    warnings,
  }

  if (!normalized.strengths.length) normalized.strengths = fallback.strengths
  if (!normalized.weakPoints.length) normalized.weakPoints = fallback.weakPoints
  if (!normalized.changeRecommendations.length) normalized.changeRecommendations = fallback.changeRecommendations
  if (!normalized.rewrittenBullets.length) normalized.rewrittenBullets = fallback.rewrittenBullets
  if (!normalized.atsChecks.length) normalized.atsChecks = fallback.atsChecks
  if (!normalized.recruiterNotes.length) normalized.recruiterNotes = fallback.recruiterNotes
  if (!normalized.nextSteps.length) normalized.nextSteps = fallback.nextSteps

  return normalized
}

function buildAtsPrompt(input: AtsAnalysisInput, fallback: AtsAnalysisResult): string {
  return `You are an expert ATS resume reviewer and recruiter. Score one resume for one exact job.

TARGET ROLE
Role: ${input.role || "Not provided"}
Company: ${input.company || "Not provided"}

JOB DESCRIPTION
${input.jobDescription}

RESUME
${input.resumeText}

DETECTED BASELINE
${JSON.stringify({
  score: fallback.atsScore,
  matchedKeywords: fallback.keywordAnalysis.matched.map((item) => item.keyword),
  missingKeywords: fallback.keywordAnalysis.missing.map((item) => item.keyword),
}, null, 2)}

Return JSON only using this exact shape:
{
  "atsScore": 0,
  "matchLevel": "low | moderate | strong | excellent",
  "summary": "Short recruiter-style summary of fit for this specific job.",
  "keywordAnalysis": {
    "matched": [{"keyword": "SQL", "importance": "high", "evidence": "Resume evidence"}],
    "missing": [{"keyword": "Forecasting", "importance": "high", "whyItMatters": "Why this matters for this job", "suggestedPlacement": "Where to add it"}],
    "weak": [{"keyword": "Leadership", "importance": "medium", "evidence": "Current weak evidence", "whyItMatters": "Why stronger proof matters", "suggestedPlacement": "How to improve"}]
  },
  "strengths": [{"title": "Strength", "evidence": "Resume evidence", "whyItMatters": "Why this helps for the job"}],
  "weakPoints": [{"title": "Weak point", "issue": "Specific issue", "fix": "Specific fix"}],
  "changeRecommendations": [{"section": "Summary", "priority": "high", "currentIssue": "Issue", "suggestedRewrite": "Rewrite guidance or example", "keywordsToAdd": ["Keyword"]}],
  "rewrittenBullets": [{"targetSection": "Experience", "after": "Improved bullet text written for the candidate", "keywords": ["Keyword"]}],
  "atsChecks": [{"label": "Keyword alignment", "status": "pass | needs-work | missing", "note": "Specific note"}],
  "recruiterNotes": ["What a recruiter would notice"],
  "nextSteps": ["Concrete next action"]
}

Rules:
- Score for this job only, not as a general resume.
- Separate matched, missing, and weak keywords.
- Do not recommend fake experience. Use truthful framing.
- Include 5-10 changes across summary, experience, skills, projects, and formatting when relevant.
- Rewritten bullets must be directly usable and should include measurable outcomes where possible.
- Keep output concise but specific.`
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

async function callGemini(prompt: string): Promise<{ provider: AiProvider; model: string; data: unknown }> {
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
          temperature: 0.15,
          maxOutputTokens: 5500,
        },
      }),
    },
    timeoutMs,
  )

  if (!response.ok) {
    const errorText = await response.text()
    throw new Error(`Gemini ATS analysis failed: ${response.status} ${errorText.slice(0, 200)}`)
  }

  const data = (await response.json()) as {
    candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>
  }
  const text = data.candidates?.[0]?.content?.parts?.map((part) => part.text || "").join("\n") || ""
  if (!text.trim()) throw new Error("Gemini returned an empty ATS response")

  return { provider: "gemini", model, data: parseJsonObject(text) }
}

async function callOpenAI(prompt: string): Promise<{ provider: AiProvider; model: string; data: unknown }> {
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
            content: "You are an ATS resume analysis expert. Return strict JSON only.",
          },
          { role: "user", content: prompt },
        ],
        response_format: { type: "json_object" },
        max_completion_tokens: 5500,
      }),
    },
    timeoutMs,
  )

  if (!response.ok) {
    const errorText = await response.text()
    throw new Error(`OpenAI ATS analysis failed: ${response.status} ${errorText.slice(0, 200)}`)
  }

  const data = (await response.json()) as { choices?: Array<{ message?: { content?: string } }> }
  const text = data.choices?.[0]?.message?.content || ""
  if (!text.trim()) throw new Error("OpenAI returned an empty ATS response")

  return { provider: "openai", model, data: parseJsonObject(text) }
}

async function callGroq(prompt: string): Promise<{ provider: AiProvider; model: string; data: unknown }> {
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
            content: "You are an ATS resume analysis expert. Return strict JSON only.",
          },
          { role: "user", content: prompt },
        ],
        response_format: { type: "json_object" },
        temperature: 0.15,
        max_tokens: 5500,
      }),
    },
    timeoutMs,
  )

  if (!response.ok) {
    const errorText = await response.text()
    throw new Error(`Groq ATS analysis failed: ${response.status} ${errorText.slice(0, 200)}`)
  }

  const data = (await response.json()) as { choices?: Array<{ message?: { content?: string } }> }
  const text = data.choices?.[0]?.message?.content || ""
  if (!text.trim()) throw new Error("Groq returned an empty ATS response")

  return { provider: "groq", model, data: parseJsonObject(text) }
}

export async function analyzeResumeForJob(
  input: AtsAnalysisInput,
  warnings: string[] = [],
): Promise<AtsAnalysisResult> {
  const fallback = fallbackAnalysis(input, warnings)
  const provider = resolveProvider()
  const prompt = buildAtsPrompt(input, fallback)

  try {
    if (provider === "gemini") {
      const result = await callGemini(prompt)
      return normalizeAnalysis(result.data, input, result.provider, result.model, warnings)
    }
    if (provider === "openai") {
      const result = await callOpenAI(prompt)
      return normalizeAnalysis(result.data, input, result.provider, result.model, warnings)
    }
    if (provider === "groq") {
      const result = await callGroq(prompt)
      return normalizeAnalysis(result.data, input, result.provider, result.model, warnings)
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error)
    return fallbackAnalysis(input, [...warnings, `AI analysis is unavailable right now, so this report used the built-in ATS scorer. ${friendlyAiError(message)}`])
  }

  return fallback
}

function friendlyAiError(message: string): string {
  if (/429|quota|credit|billing|prepayment/i.test(message)) {
    return "The selected AI provider is out of credits or has hit a quota limit."
  }
  if (/api[_ -]?key|not configured/i.test(message)) {
    return "No active AI provider key is configured."
  }
  if (/timeout|aborted/i.test(message)) {
    return "The AI provider timed out before returning a full response."
  }

  return "The AI provider did not return a usable response."
}

export async function extractResumeTextFromFile(file?: {
  name?: string
  type?: string
  data?: string
}): Promise<{ text: string; warning?: string }> {
  if (!file?.data) return { text: "" }

  const localExtraction = await extractResumeTextLocally(file)
  if (localExtraction.text && localExtraction.text.length >= 80) {
    return localExtraction
  }

  const apiKey = process.env.GEMINI_API_KEY
  if (!apiKey) {
    return {
      text: localExtraction.text,
      warning:
        localExtraction.warning ||
        "Could not extract enough text from this resume file. Paste resume text instead, or configure Gemini on Render for scanned PDFs and image resumes.",
    }
  }

  const model = process.env.GEMINI_MODEL || "gemini-2.5-flash-lite"
  const timeoutMs = Number(process.env.RESUME_EXTRACTION_TIMEOUT_MS || 12000)
  const mimeType = file.type || "application/pdf"
  const response = await fetchWithTimeout(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": apiKey,
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              {
                text:
                  "Extract plain resume text for ATS analysis. Preserve section headings, skills, job titles, company names, dates, projects, education, and bullet points. Return plain text only.",
              },
              {
                inline_data: {
                  mime_type: mimeType,
                  data: file.data,
                },
              },
            ],
          },
        ],
        generationConfig: {
          temperature: 0.05,
          maxOutputTokens: 3000,
        },
      }),
    },
    timeoutMs,
  )

  if (!response.ok) {
    const errorText = await response.text()
    return {
      text: localExtraction.text,
      warning: [
        localExtraction.warning,
        `Gemini resume extraction failed: ${response.status} ${errorText.slice(0, 160)}`,
      ]
        .filter(Boolean)
        .join(" "),
    }
  }

  const data = (await response.json()) as {
    candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>
  }
  const text = cleanExtractedResumeText(
    data.candidates?.[0]?.content?.parts?.map((part) => part.text || "").join("\n") || "",
  )

  if (text) {
    return {
      text: text.slice(0, 18000),
      warning: localExtraction.warning,
    }
  }

  return {
    text: localExtraction.text,
    warning:
      localExtraction.warning ||
      "Gemini did not return readable resume text. Paste resume text or upload a text-based PDF/DOCX.",
  }
}

async function extractResumeTextLocally(file: {
  name?: string
  type?: string
  data?: string
}): Promise<{ text: string; warning?: string }> {
  const name = (file.name || "").toLowerCase()
  const type = (file.type || "").toLowerCase()
  const buffer = Buffer.from(file.data || "", "base64")

  if (!buffer.length) {
    return { text: "", warning: "The uploaded resume file was empty." }
  }

  if (type.includes("pdf") || name.endsWith(".pdf")) {
    return extractPdfText(buffer)
  }

  if (
    type.includes("wordprocessingml.document") ||
    type.includes("msword") ||
    name.endsWith(".docx")
  ) {
    if (!name.endsWith(".docx") && !type.includes("wordprocessingml.document")) {
      return {
        text: "",
        warning: "Legacy .doc files cannot be read locally. Upload a DOCX/PDF version or paste the resume text.",
      }
    }

    return extractDocxText(buffer)
  }

  if (type.startsWith("image/")) {
    return {
      text: "",
      warning: "Image resumes require Gemini extraction. Paste resume text if Gemini is not configured.",
    }
  }

  return {
    text: "",
    warning: "This resume file type is not readable locally. Upload PDF/DOCX/TXT or paste resume text.",
  }
}

async function extractPdfText(buffer: Buffer): Promise<{ text: string; warning?: string }> {
  try {
    const { PDFParse } = await import("pdf-parse")
    const parser = new PDFParse({ data: buffer })

    try {
      const result = await parser.getText()
      const text = cleanExtractedResumeText(result.text || "")

      if (text.length >= 80) {
        return { text: text.slice(0, 18000) }
      }

      return {
        text: text.slice(0, 18000),
        warning:
          "The PDF was uploaded, but very little selectable text was found. If it is a scanned PDF, paste the resume text or configure Gemini extraction.",
      }
    } finally {
      await parser.destroy()
    }
  } catch (error) {
    return {
      text: "",
      warning: `PDF text extraction failed: ${error instanceof Error ? error.message : String(error)}`,
    }
  }
}

async function extractDocxText(buffer: Buffer): Promise<{ text: string; warning?: string }> {
  try {
    const mammoth = await import("mammoth")
    const result = await mammoth.extractRawText({ buffer })
    const text = cleanExtractedResumeText(result.value || "")
    const warning = result.messages?.length
      ? `DOCX text extraction completed with warnings: ${result.messages
          .map((message) => message.message)
          .filter(Boolean)
          .slice(0, 2)
          .join("; ")}`
      : undefined

    if (text.length >= 80) {
      return { text: text.slice(0, 18000), warning }
    }

    return {
      text: text.slice(0, 18000),
      warning: warning || "The DOCX was uploaded, but very little readable text was found.",
    }
  } catch (error) {
    return {
      text: "",
      warning: `DOCX text extraction failed: ${error instanceof Error ? error.message : String(error)}`,
    }
  }
}

function cleanExtractedResumeText(text: string): string {
  return text
    .replace(/\r/g, "\n")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .replace(/[ \t]{2,}/g, " ")
    .trim()
}
