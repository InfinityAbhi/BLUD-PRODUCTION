"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  ClipboardCheck,
  FileText,
  Gauge,
  Loader2,
  Search,
  Sparkles,
  Target,
  Upload,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { ATS_RESULT_STORAGE_KEY, type AtsResultPayload } from "@/lib/ats-types"

function fileToPayload(file: File): Promise<{ name: string; type: string; data: string }> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onerror = () => reject(new Error("Could not read the resume file."))
    reader.onload = () => {
      const result = String(reader.result || "")
      const data = result.includes(",") ? result.split(",")[1] : result
      resolve({
        name: file.name,
        type: file.type || "application/octet-stream",
        data,
      })
    }
    reader.readAsDataURL(file)
  })
}

export default function AtsScorePage() {
  const router = useRouter()
  const [role, setRole] = useState("")
  const [company, setCompany] = useState("")
  const [jobDescription, setJobDescription] = useState("")
  const [resumeText, setResumeText] = useState("")
  const [resumeFile, setResumeFile] = useState<{ name: string; type: string; data: string } | null>(null)
  const [resumeFileName, setResumeFileName] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const canSubmit = useMemo(
    () => jobDescription.trim().length > 40 && (resumeText.trim().length > 80 || resumeFile),
    [jobDescription, resumeText, resumeFile],
  )

  const handleFileChange = async (file?: File) => {
    if (!file) return
    setError("")
    setResumeFileName(file.name)

    if (file.size > 6 * 1024 * 1024) {
      setError("Upload a resume smaller than 6 MB.")
      setResumeFile(null)
      return
    }

    if (file.type.startsWith("text/") || file.name.endsWith(".txt") || file.name.endsWith(".md")) {
      setResumeText(await file.text())
      setResumeFile(null)
      return
    }

    const payload = await fileToPayload(file)
    setResumeFile(payload)
  }

  const handleAnalyze = async () => {
    setLoading(true)
    setError("")

    try {
      const response = await fetch("/api/analyze-resume", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          role,
          company,
          jobDescription,
          resumeText,
          resumeFile,
        }),
      })

      const data = await response.json()
      if (!response.ok) {
        const warnings = Array.isArray(data.warnings) && data.warnings.length ? ` ${data.warnings.join(" ")}` : ""
        throw new Error(`${data.error || "Resume analysis failed."}${warnings}`)
      }

      const result: AtsResultPayload = {
        analysis: data.analysis,
        role: role.trim(),
        company: company.trim(),
        jobDescription: jobDescription.trim(),
        resumeFileName,
        extractedResumeText: String(data.extractedResumeText || resumeText).trim(),
        createdAt: new Date().toISOString(),
      }

      sessionStorage.setItem(ATS_RESULT_STORAGE_KEY, JSON.stringify(result))
      router.push("/ats-score/results")
    } catch (err) {
      setError(err instanceof Error ? err.message : "Resume analysis failed.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="blud-page blud-soft-bg blud-grid-bg min-h-screen">
      <div className="border-b border-[#dfe6dd]/80 bg-[#f9fbf7]/90 backdrop-blur-xl">
        <div className="blud-shell flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <img src="/blud-logo.png" alt="Blud AI" className="h-9 w-9 rounded-md object-contain" />
            <span className="text-sm font-semibold tracking-wide text-[#172b27]">Blud AI</span>
          </Link>
          <div className="flex items-center gap-3">
            <Link href="/" className="hidden text-sm font-medium text-[#526561] hover:text-[#10231f] sm:inline-flex">
              Home
            </Link>
            <Button asChild className="blud-action">
              <Link href="/auth/signup">
                Get Started
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>

      <div className="blud-shell py-10">
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-[#526561] transition-colors hover:text-[#123b35]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>

        <section className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          <div>
            <span className="blud-badge">
              <Sparkles className="h-3.5 w-3.5 text-[#197568]" />
              ATS Score for One Exact Job
            </span>
            <h1 className="mt-6 text-balance text-5xl font-semibold leading-[1.03] tracking-tight text-[#10201d]">
              Check How Well Your Resume Matches the Role.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-[#526561]">
              Upload or paste your resume, add a job description, and get a focused ATS report with keyword gaps,
              strong points, weak points, and rewrite recommendations.
            </p>

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {[
                [Gauge, "Resume Score", "Job-specific fit score"],
                [Search, "Keyword Gaps", "Matched, missing, and weak"],
                [ClipboardCheck, "Changes Needed", "Specific rewrite guidance"],
              ].map(([Icon, title, text]) => {
                const FeatureIcon = Icon as typeof Gauge
                return (
                  <div key={title as string} className="rounded-md border border-[#dfe6dd] bg-white/75 p-4">
                    <FeatureIcon className="h-5 w-5 text-[#197568]" />
                    <p className="mt-4 text-sm font-semibold text-[#172b27]">{title as string}</p>
                    <p className="mt-1 text-xs leading-5 text-[#61746f]">{text as string}</p>
                  </div>
                )
              })}
            </div>
          </div>

          <Card className="border-[#dfe6dd] bg-white/90 shadow-[0_18px_60px_rgba(23,43,39,0.08)]">
            <CardHeader>
              <CardTitle className="text-[#10231f]">Resume and Job Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-sm font-medium text-[#35504b]">Target Role</label>
                  <Input
                    value={role}
                    onChange={(event) => setRole(event.target.value)}
                    placeholder="AI Product Manager"
                    className="mt-2 border-[#cfd9d3] bg-white"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-[#35504b]">Company</label>
                  <Input
                    value={company}
                    onChange={(event) => setCompany(event.target.value)}
                    placeholder="Target Company"
                    className="mt-2 border-[#cfd9d3] bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-[#35504b]">Job Description</label>
                <Textarea
                  value={jobDescription}
                  onChange={(event) => setJobDescription(event.target.value)}
                  placeholder="Paste the full job description here..."
                  className="mt-2 min-h-44 border-[#cfd9d3] bg-white"
                />
              </div>

              <div className="rounded-md border border-dashed border-[#cfd9d3] bg-[#f9fbf7] p-4">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-md bg-[#e7f2ed]">
                      <Upload className="h-5 w-5 text-[#197568]" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-[#10231f]">Upload Resume</p>
                      <p className="text-xs text-[#61746f]">
                        PDF, DOCX, or text. Scanned/image resumes need Gemini or pasted text.
                      </p>
                    </div>
                  </div>
                  <label className="inline-flex cursor-pointer items-center justify-center rounded-md border border-[#cfd9d3] bg-white px-4 py-2 text-sm font-medium text-[#223532] hover:bg-[#f7f8f4]">
                    Choose File
                    <input
                      type="file"
                      accept=".pdf,.doc,.docx,.txt,.md,image/*"
                      className="sr-only"
                      onChange={(event) => handleFileChange(event.target.files?.[0])}
                    />
                  </label>
                </div>
                {resumeFileName && (
                  <div className="mt-3 space-y-1">
                    <div className="flex items-center gap-2 text-sm text-[#526561]">
                      <FileText className="h-4 w-4" />
                      {resumeFileName}
                    </div>
                    {resumeFile && (
                      <p className="text-xs leading-5 text-[#61746f]">
                        Text-based PDFs and DOCX files are read automatically. Paste resume text if the file is
                        scanned.
                      </p>
                    )}
                  </div>
                )}
              </div>

              <div>
                <label className="text-sm font-medium text-[#35504b]">Resume Text</label>
                <Textarea
                  value={resumeText}
                  onChange={(event) => setResumeText(event.target.value)}
                  placeholder="Paste your resume text here. This is optional if you upload a readable PDF or DOCX."
                  className="mt-2 min-h-40 border-[#cfd9d3] bg-white"
                />
              </div>

              {error && (
                <div className="rounded-md border border-[#e5c4bc] bg-[#f8e8e4] p-3 text-sm text-[#9a3f32]">
                  <div className="flex gap-2">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    {error}
                  </div>
                </div>
              )}

              <Button onClick={handleAnalyze} disabled={loading || !canSubmit} className="h-12 w-full blud-action">
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Target className="h-4 w-4" />}
                {loading ? "Analyzing Resume..." : "Analyze ATS Fit"}
              </Button>
            </CardContent>
          </Card>
        </section>
      </div>
    </main>
  )
}
