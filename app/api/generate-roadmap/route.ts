import { NextResponse, type NextRequest } from "next/server"
import { createClient, type SupabaseClient } from "@supabase/supabase-js"
import { generateRoadmapDraft } from "@/lib/roadmap-ai"
import {
  curateRoadmapResources,
  normalizeRoadmapDraft,
  type RoadmapInput,
} from "@/lib/roadmap-curation"

export const runtime = "nodejs"
export const maxDuration = 60

interface CreateRoadmapBody {
  userId?: string
  title?: string
  company?: string
  role?: string
  jobDescription?: string
  experienceLevel?: string
  currentSkills?: string
  careerGoals?: string
  resumeText?: string
  resumeFile?: {
    name?: string
    type?: string
    data?: string
  }
}

function getSupabaseAdmin(): SupabaseClient {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY

  if (!supabaseUrl || !serviceRoleKey) {
    throw new Error("Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in Vercel environment variables")
  }

  return createClient(supabaseUrl, serviceRoleKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  })
}

function clean(value: unknown): string {
  return typeof value === "string" ? value.trim() : ""
}

function validateInput(body: CreateRoadmapBody) {
  const missingFields: string[] = []
  if (!clean(body.userId)) missingFields.push("userId")
  if (!clean(body.title)) missingFields.push("title")
  if (!clean(body.company)) missingFields.push("company")
  if (!clean(body.role)) missingFields.push("role")
  if (!clean(body.jobDescription)) missingFields.push("jobDescription")

  if (missingFields.length > 0) {
    return {
      ok: false as const,
      response: NextResponse.json(
        {
          error: "Missing required fields",
          details: `The following fields are required: ${missingFields.join(", ")}`,
          missingFields,
        },
        { status: 400 },
      ),
    }
  }

  return { ok: true as const }
}

async function testDatabaseConnection(supabase: SupabaseClient) {
  const { error } = await supabase.from("roadmaps").select("id", { count: "exact", head: true })
  if (error) throw error
}

async function extractResumeProfile(body: CreateRoadmapBody): Promise<{ profile: string; warning?: string }> {
  const resumeText = clean(body.resumeText)
  const fileData = clean(body.resumeFile?.data)
  const fileType = clean(body.resumeFile?.type) || "application/pdf"

  if (resumeText) {
    return { profile: resumeText.slice(0, 8000) }
  }

  if (!fileData) return { profile: "" }

  const apiKey = process.env.GEMINI_API_KEY
  if (!apiKey) {
    return { profile: "", warning: "Resume file was provided, but GEMINI_API_KEY is required to read uploaded resumes." }
  }

  const model = process.env.GEMINI_MODEL || "gemini-2.5-flash-lite"
  const timeoutMs = Number(process.env.RESUME_EXTRACTION_TIMEOUT_MS || 12000)
  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), timeoutMs)

  try {
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": apiKey,
      },
      signal: controller.signal,
      body: JSON.stringify({
        contents: [
          {
            parts: [
              {
                text:
                  "Extract a concise candidate profile from this resume for career-roadmap personalization. Return plain text only with: current level, strongest skills, notable projects, experience gaps, and resume evidence relevant to a target job. Keep it under 900 words.",
              },
              {
                inline_data: {
                  mime_type: fileType,
                  data: fileData,
                },
              },
            ],
          },
        ],
        generationConfig: {
          temperature: 0.1,
          maxOutputTokens: 1800,
        },
      }),
    })

    if (!response.ok) {
      const errorText = await response.text()
      return { profile: "", warning: `Resume extraction failed: ${response.status} ${errorText.slice(0, 160)}` }
    }

    const data = (await response.json()) as {
      candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>
    }
    const profile = data.candidates?.[0]?.content?.parts?.map((part) => part.text || "").join("\n").trim() || ""
    return { profile: profile.slice(0, 8000) }
  } catch (error) {
    const message =
      error instanceof Error && error.name === "AbortError"
        ? "Resume extraction timed out; continuing without resume context."
        : "Resume extraction failed; continuing without resume context."
    return { profile: "", warning: message }
  } finally {
    clearTimeout(timeout)
  }
}

async function saveRoadmap(
  supabase: SupabaseClient,
  userId: string,
  input: RoadmapInput,
  roadmapData: unknown,
) {
  const shared = {
    user_id: userId,
    title: input.title,
    company: input.company,
    roadmap_data: roadmapData,
  }
  const jobDetails = `${input.role}\n\n${input.jobDescription}`

  const attempts = [
    { ...shared, role: input.role, job_details: jobDetails },
    { ...shared, role: input.role },
    { ...shared, job_details: jobDetails },
  ]

  let lastError: unknown = null

  for (const payload of attempts) {
    const { data, error } = await supabase
      .from("roadmaps")
      .insert(payload as Record<string, unknown>)
      .select()
      .single()
    if (!error) {
      return {
        ...data,
        role: data.role || input.role,
        roadmap_data: roadmapData,
      }
    }
    lastError = error
  }

  throw lastError instanceof Error ? lastError : new Error("Failed to save roadmap")
}

export async function POST(request: NextRequest) {
  try {
    let body: CreateRoadmapBody
    try {
      body = (await request.json()) as CreateRoadmapBody
    } catch {
      return NextResponse.json({ error: "Invalid JSON in request body" }, { status: 400 })
    }

    const validation = validateInput(body)
    if (!validation.ok) return validation.response

    const resume = await extractResumeProfile(body)
    const input: RoadmapInput = {
      title: clean(body.title),
      company: clean(body.company),
      role: clean(body.role),
      jobDescription: clean(body.jobDescription),
      experienceLevel: clean(body.experienceLevel) || "mid-level",
      currentSkills: clean(body.currentSkills),
      resumeText: clean(body.resumeText),
      resumeProfile: resume.profile,
      careerGoals:
        clean(body.careerGoals) ||
        `I want to become a ${clean(body.role)} at ${clean(body.company)} and build proof for the exact job requirements.`,
    }

    const supabase = getSupabaseAdmin()
    await testDatabaseConnection(supabase)

    const curation = await curateRoadmapResources(input)
    if (resume.warning) curation.warnings.push(resume.warning)

    let draft
    try {
      draft = await generateRoadmapDraft(input, curation)
    } catch (error) {
      curation.warnings.push(
        error instanceof Error
          ? `AI generation timed out or failed: ${error.message}`
          : "AI generation timed out or failed.",
      )
      draft = {
        provider: "none" as const,
        model: "deterministic-fallback",
        data: null,
      }
    }
    const aiProvider = `${draft.provider}:${draft.model}`
    const roadmapData = normalizeRoadmapDraft(input, draft.data, curation, aiProvider)

    const savedRoadmap = await saveRoadmap(supabase, clean(body.userId), input, roadmapData)

    return NextResponse.json({
      ...savedRoadmap,
      aiGenerated: draft.provider !== "none",
      curationProvider: curation.provider,
      warnings: curation.warnings,
      message:
        draft.provider !== "none"
          ? `Roadmap generated with ${aiProvider} and curated resource evidence`
          : "Roadmap generated with deterministic fallback and curated resource evidence",
    })
  } catch (error) {
    console.error("Roadmap generation failed:", error)
    return NextResponse.json(
      {
        error: "Failed to generate job roadmap",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
  }
}
