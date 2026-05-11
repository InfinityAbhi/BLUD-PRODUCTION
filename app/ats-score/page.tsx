"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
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
import { Card, CardContent } from "@/components/ui/card"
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

const scoreSteps = [
  [Gauge, "Score", "Job-specific ATS match"],
  [Search, "Locate", "Matched and missing keywords"],
  [ClipboardCheck, "Improve", "Concrete changes to apply"],
]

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
        <div className="blud-wide-shell flex h-16 items-center justify-between">
          <Link href="/" className="flex min-w-0 items-center gap-3">
            <img src="/blud-logo.png" alt="Blud AI" className="h-9 w-9 shrink-0 rounded-md object-contain" />
            <span className="whitespace-nowrap text-sm font-semibold tracking-wide text-[#172b27]">Blud AI</span>
          </Link>
          <div className="flex shrink-0 items-center gap-3">
            <Link href="/" className="hidden whitespace-nowrap text-sm font-medium text-[#526561] hover:text-[#10231f] sm:inline-flex">
              Home
            </Link>
            <Button asChild className="blud-action h-10 px-5">
              <Link href="/auth/signup">
                Get Started
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>

      <div className="blud-wide-shell py-8 lg:py-10">
        <Link
          href="/"
          className="mb-7 inline-flex items-center gap-2 whitespace-nowrap text-sm font-medium text-[#526561] transition-colors hover:text-[#123b35]"
        >
          <ArrowLeft className="h-4 w-4 shrink-0" />
          Back to Home
        </Link>

        <section className="blud-fade-up">
          <div className="grid gap-7 xl:grid-cols-[minmax(0,1fr)_minmax(420px,0.42fr)] xl:items-end">
            <div className="min-w-0">
              <span className="blud-badge whitespace-nowrap">
                <Sparkles className="h-3.5 w-3.5 text-[#197568]" />
                ATS Score for One Exact Job
              </span>
              <h1 className="mt-5 max-w-[1320px] text-balance text-[clamp(2.8rem,4.9vw,6.2rem)] font-semibold leading-[0.98] tracking-tight text-[#10201d]">
                See How Your Resume Matches the Role.
              </h1>
              <p className="mt-5 max-w-[980px] text-lg leading-8 text-[#526561]">
                Build a full ATS report with extracted resume text, keyword highlighting, missing skills, weak points,
                strong points, and rewrite recommendations for the exact job description.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-3 xl:grid-cols-1">
              {scoreSteps.map(([Icon, title, text], index) => {
                const StepIcon = Icon as typeof Gauge
                return (
                  <div
                    key={title as string}
                    className={`blud-card-motion blud-fade-up blud-delay-${Math.min(index + 1, 3)} flex items-center gap-4 rounded-md border border-[#dfe6dd] bg-white/82 p-4`}
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-[#e7f2ed]">
                      <StepIcon className="h-5 w-5 text-[#197568]" />
                    </div>
                    <div className="min-w-0">
                      <p className="whitespace-nowrap text-sm font-semibold text-[#172b27]">{title as string}</p>
                      <p className="mt-1 text-sm leading-5 text-[#61746f]">{text as string}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        <Card className="blud-fade-up blud-delay-1 mt-8 overflow-hidden border-[#dfe6dd] bg-white/95 shadow-[0_28px_90px_rgba(23,43,39,0.12)]">
          <CardContent className="p-0">
            <div className="border-b border-[#dfe6dd] bg-[#fbfcf9] px-6 py-5 lg:px-8">
              <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#197568]">Resume Analyzer</p>
                  <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#10231f]">Resume and Job Details</h2>
                </div>
                <div className="flex flex-wrap gap-3">
                  {["PDF/DOCX extraction", "Resume highlighting", "Job-specific scoring"].map((item) => (
                    <div
                      key={item}
                      className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-[#d6e1d8] bg-[#eef4ee] px-3 py-1 text-xs font-medium text-[#197568]"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid gap-0 xl:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
              <div className="space-y-5 border-b border-[#dfe6dd] p-6 lg:p-8 xl:border-b-0 xl:border-r">
                <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_minmax(260px,0.72fr)]">
                  <div className="min-w-0">
                    <label className="text-sm font-medium text-[#35504b]">Target Role</label>
                    <Input
                      value={role}
                      onChange={(event) => setRole(event.target.value)}
                      placeholder="AI Product Manager"
                      className="blud-control mt-2"
                    />
                  </div>
                  <div className="min-w-0">
                    <label className="text-sm font-medium text-[#35504b]">Company</label>
                    <Input
                      value={company}
                      onChange={(event) => setCompany(event.target.value)}
                      placeholder="Target Company"
                      className="blud-control mt-2"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium text-[#35504b]">Job Description</label>
                  <Textarea
                    value={jobDescription}
                    onChange={(event) => setJobDescription(event.target.value)}
                    placeholder="Paste the full job description here..."
                    className="blud-control mt-2 min-h-[360px] resize-y xl:min-h-[430px]"
                  />
                </div>
              </div>

              <div className="space-y-5 p-6 lg:p-8">
                <div className="rounded-md border border-dashed border-[#cfd9d3] bg-[#f9fbf7] p-4">
                  <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-[#e7f2ed]">
                        <Upload className="h-5 w-5 text-[#197568]" />
                      </div>
                      <div className="min-w-0">
                        <p className="whitespace-nowrap text-sm font-semibold text-[#10231f]">Upload Resume</p>
                        <p className="mt-1 text-sm leading-6 text-[#61746f]">
                          PDF, DOCX, or text. Scanned/image resumes need Gemini or pasted text.
                        </p>
                      </div>
                    </div>
                    <label className="inline-flex h-12 min-w-[132px] cursor-pointer items-center justify-center whitespace-nowrap rounded-md border border-[#cfd9d3] bg-white px-5 text-sm font-semibold text-[#223532] shadow-sm transition-colors hover:bg-[#f7f8f4]">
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
                    <div className="mt-4 rounded-md border border-[#dfe6dd] bg-white p-3">
                      <div className="flex min-w-0 items-center gap-2 text-sm font-medium text-[#526561]">
                        <FileText className="h-4 w-4 shrink-0" />
                        <span className="min-w-0 truncate">{resumeFileName}</span>
                      </div>
                      {resumeFile && (
                        <p className="mt-2 text-xs leading-5 text-[#61746f]">
                          Text-based PDFs and DOCX files are read automatically. Paste resume text if the file is scanned.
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
                    className="blud-control mt-2 min-h-[315px] resize-y xl:min-h-[375px]"
                  />
                </div>

                {error && (
                  <div className="rounded-md border border-[#e5c4bc] bg-[#f8e8e4] p-3 text-sm leading-6 text-[#9a3f32]">
                    <div className="flex gap-2">
                      <AlertCircle className="mt-1 h-4 w-4 shrink-0" />
                      {error}
                    </div>
                  </div>
                )}

                <Button
                  onClick={handleAnalyze}
                  disabled={loading || !canSubmit}
                  className="h-14 min-h-14 w-full whitespace-nowrap rounded-md bg-[#123b35] text-base font-semibold text-white shadow-[0_18px_40px_rgba(18,59,53,0.22)] transition-all hover:-translate-y-0.5 hover:bg-[#0d2d28] disabled:translate-y-0 disabled:opacity-55"
                >
                  {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Target className="h-4 w-4" />}
                  {loading ? "Analyzing Resume..." : "Analyze ATS Fit"}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  )
}
