import { NextResponse, type NextRequest } from "next/server"

import { analyzeResumeForJob, extractResumeTextFromFile } from "@/lib/ats-analysis"

export const runtime = "nodejs"
export const maxDuration = 60

interface AnalyzeResumeBody {
  role?: string
  company?: string
  jobDescription?: string
  resumeText?: string
  resumeFile?: {
    name?: string
    type?: string
    data?: string
  }
}

function clean(value: unknown): string {
  return typeof value === "string" ? value.trim() : ""
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as AnalyzeResumeBody
    const role = clean(body.role)
    const company = clean(body.company)
    const jobDescription = clean(body.jobDescription)
    const warnings: string[] = []

    if (!jobDescription) {
      return NextResponse.json({ error: "Job description is required." }, { status: 400 })
    }

    let resumeText = clean(body.resumeText)

    if (!resumeText && body.resumeFile?.data) {
      const extracted = await extractResumeTextFromFile(body.resumeFile)
      resumeText = extracted.text
      if (extracted.warning) warnings.push(extracted.warning)
    }

    if (!resumeText) {
      const uploadedFileName = clean(body.resumeFile?.name)

      return NextResponse.json(
        {
          error: uploadedFileName
            ? `We could not read enough text from "${uploadedFileName}". Paste the resume text or upload a text-based PDF/DOCX.`
            : "Resume text is required. Paste resume text or upload a text-based PDF/DOCX.",
          warnings,
        },
        { status: 400 },
      )
    }

    const analysis = await analyzeResumeForJob(
      {
        role: role || "Target role",
        company,
        jobDescription: jobDescription.slice(0, 20000),
        resumeText: resumeText.slice(0, 20000),
      },
      warnings,
    )

    return NextResponse.json({
      analysis,
      extractedResumeText: resumeText.slice(0, 20000),
    })
  } catch (error) {
    console.error("Resume analysis failed:", error)
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : "Resume analysis failed.",
      },
      { status: 500 },
    )
  }
}
