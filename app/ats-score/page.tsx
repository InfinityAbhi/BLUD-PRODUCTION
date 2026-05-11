"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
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
  ShieldAlert,
  Sparkles,
  Target,
  Upload,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

interface AtsAnalysis {
  provider: string
  model: string
  atsScore: number
  matchLevel: string
  summary: string
  keywordAnalysis: {
    matched: Array<Record<string, string>>
    missing: Array<Record<string, string>>
    weak: Array<Record<string, string>>
  }
  strengths: Array<Record<string, string>>
  weakPoints: Array<Record<string, string>>
  changeRecommendations: Array<{
    section: string
    priority: "high" | "medium" | "low"
    currentIssue: string
    suggestedRewrite: string
    keywordsToAdd: string[]
  }>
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

function fileToPayload(file: File): Promise<{ name: string; type: string; data: string; text?: string }> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onerror = () => reject(new Error("Could not read resume file."))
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

function scoreColor(score: number) {
  if (score >= 85) return "#197568"
  if (score >= 70) return "#315f72"
  if (score >= 50) return "#a66a1f"
  return "#9a3f32"
}

function priorityClass(priority: string) {
  if (priority === "high") return "bg-[#f8e8e4] text-[#9a3f32] border-[#e5c4bc]"
  if (priority === "medium") return "bg-[#fff5e5] text-[#8f5a1e] border-[#ebd6b3]"
  return "bg-[#eef4ee] text-[#197568] border-[#d6e1d8]"
}

export default function AtsScorePage() {
  const [role, setRole] = useState("")
  const [company, setCompany] = useState("")
  const [jobDescription, setJobDescription] = useState("")
  const [resumeText, setResumeText] = useState("")
  const [resumeFile, setResumeFile] = useState<{ name: string; type: string; data: string } | null>(null)
  const [resumeFileName, setResumeFileName] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [analysis, setAnalysis] = useState<AtsAnalysis | null>(null)

  const canSubmit = useMemo(
    () => jobDescription.trim().length > 40 && (resumeText.trim().length > 80 || resumeFile),
    [jobDescription, resumeText, resumeFile],
  )

  const handleFileChange = async (file?: File) => {
    if (!file) return
    setError("")
    setResumeFileName(file.name)

    if (file.size > 6 * 1024 * 1024) {
      setError("Upload a resume smaller than 6MB.")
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
    setAnalysis(null)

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
      setAnalysis(data.analysis)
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
                Get started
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
          Back to home
        </Link>

        <section className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          <div>
            <span className="blud-badge">
              <Sparkles className="h-3.5 w-3.5 text-[#197568]" />
              ATS score for one exact job
            </span>
            <h1 className="mt-6 text-balance text-5xl font-semibold leading-[1.03] tracking-tight text-[#10201d]">
              Check how well your resume matches a target role.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-[#526561]">
              Upload or paste your resume, add a job description, and get a focused ATS score with matched keywords,
              missing keywords, weak points, strong points, and rewrite recommendations.
            </p>

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {[
                [Gauge, "Resume score", "Job-specific fit score"],
                [Search, "Keyword gaps", "Matched, missing, weak"],
                [ClipboardCheck, "Changes needed", "Specific rewrite guidance"],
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
              <CardTitle className="text-[#10231f]">Resume and job input</CardTitle>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-sm font-medium text-[#35504b]">Target role</label>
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
                    placeholder="Target company"
                    className="mt-2 border-[#cfd9d3] bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-[#35504b]">Job description</label>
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
                      <p className="text-sm font-medium text-[#10231f]">Upload resume</p>
                      <p className="text-xs text-[#61746f]">
                        PDF, DOCX, or text. Scanned/image resumes need Gemini or pasted text.
                      </p>
                    </div>
                  </div>
                  <label className="inline-flex cursor-pointer items-center justify-center rounded-md border border-[#cfd9d3] bg-white px-4 py-2 text-sm font-medium text-[#223532] hover:bg-[#f7f8f4]">
                    Choose file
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
                        Text-based PDFs and DOCX files are read automatically. Paste resume text if this file is
                        scanned.
                      </p>
                    )}
                  </div>
                )}
              </div>

              <div>
                <label className="text-sm font-medium text-[#35504b]">Resume text</label>
                <Textarea
                  value={resumeText}
                  onChange={(event) => setResumeText(event.target.value)}
                  placeholder="Paste your resume text here, especially if you do not use Gemini for file extraction..."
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
                {loading ? "Analyzing resume..." : "Analyze ATS fit"}
              </Button>
            </CardContent>
          </Card>
        </section>

        {analysis && (
          <section className="mt-10 space-y-6">
            {analysis.warnings?.length ? (
              <div className="rounded-md border border-[#ebd6b3] bg-[#fff5e5] p-4 text-sm text-[#795f39]">
                {analysis.warnings.map((warning) => (
                  <div key={warning} className="flex gap-2">
                    <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" />
                    {warning}
                  </div>
                ))}
              </div>
            ) : null}

            <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
              <Card className="border-[#dfe6dd] bg-white/90 shadow-[0_18px_60px_rgba(23,43,39,0.08)]">
                <CardContent className="p-7 text-center">
                  <div
                    className="mx-auto flex h-44 w-44 items-center justify-center rounded-full"
                    style={{
                      background: `conic-gradient(${scoreColor(analysis.atsScore)} ${analysis.atsScore * 3.6}deg, #e8efea 0deg)`,
                    }}
                  >
                    <div className="flex h-36 w-36 flex-col items-center justify-center rounded-full bg-white">
                      <span className="text-5xl font-semibold text-[#10231f]">{analysis.atsScore}</span>
                      <span className="mt-1 text-xs font-medium uppercase tracking-[0.2em] text-[#61746f]">
                        ATS score
                      </span>
                    </div>
                  </div>
                  <Badge className="mt-5 border-[#d6e1d8] bg-[#eef4ee] text-[#197568]">
                    {analysis.matchLevel} match
                  </Badge>
                  <p className="mt-5 text-sm leading-6 text-[#526561]">{analysis.summary}</p>
                  <p className="mt-4 text-xs text-[#8a9a95]">
                    Provider: {analysis.provider} / {analysis.model}
                  </p>
                </CardContent>
              </Card>

              <div className="grid gap-4 md:grid-cols-3">
                {[
                  ["Matched keywords", analysis.keywordAnalysis.matched, CheckCircle2, "text-[#197568]"],
                  ["Missing keywords", analysis.keywordAnalysis.missing, AlertCircle, "text-[#9a3f32]"],
                  ["Weak keywords", analysis.keywordAnalysis.weak, ShieldAlert, "text-[#a66a1f]"],
                ].map(([title, items, Icon, iconClass]) => {
                  const SectionIcon = Icon as typeof CheckCircle2
                  const list = items as Array<Record<string, string>>
                  return (
                    <Card key={title as string} className="border-[#dfe6dd] bg-white/90">
                      <CardHeader className="pb-3">
                        <CardTitle className="flex items-center gap-2 text-base text-[#10231f]">
                          <SectionIcon className={`h-4 w-4 ${iconClass as string}`} />
                          {title as string}
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-2">
                        {list.length ? (
                          list.slice(0, 10).map((item) => (
                            <div key={item.keyword} className="rounded-md border border-[#dfe6dd] bg-[#fbfcf9] p-3">
                              <p className="text-sm font-medium text-[#10231f]">{item.keyword}</p>
                              <p className="mt-1 text-xs leading-5 text-[#61746f]">
                                {item.evidence || item.whyItMatters || item.suggestedPlacement}
                              </p>
                            </div>
                          ))
                        ) : (
                          <p className="text-sm text-[#61746f]">No items returned.</p>
                        )}
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              <Card className="border-[#dfe6dd] bg-white/90">
                <CardHeader>
                  <CardTitle className="text-[#10231f]">Strong points</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {analysis.strengths.map((item) => (
                    <div key={item.title} className="rounded-md border border-[#dfe6dd] bg-[#fbfcf9] p-4">
                      <p className="font-medium text-[#10231f]">{item.title}</p>
                      <p className="mt-2 text-sm leading-6 text-[#526561]">{item.evidence}</p>
                      <p className="mt-2 text-xs leading-5 text-[#7b8985]">{item.whyItMatters}</p>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card className="border-[#dfe6dd] bg-white/90">
                <CardHeader>
                  <CardTitle className="text-[#10231f]">Weak points</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {analysis.weakPoints.map((item) => (
                    <div key={item.title} className="rounded-md border border-[#dfe6dd] bg-[#fbfcf9] p-4">
                      <p className="font-medium text-[#10231f]">{item.title}</p>
                      <p className="mt-2 text-sm leading-6 text-[#9a3f32]">{item.issue}</p>
                      <p className="mt-2 text-sm leading-6 text-[#526561]">{item.fix}</p>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            <Card className="border-[#dfe6dd] bg-white/90">
              <CardHeader>
                <CardTitle className="text-[#10231f]">Changes needed</CardTitle>
              </CardHeader>
              <CardContent className="grid gap-4 lg:grid-cols-2">
                {analysis.changeRecommendations.map((item, index) => (
                  <div key={`${item.section}-${index}`} className="rounded-md border border-[#dfe6dd] bg-[#fbfcf9] p-4">
                    <div className="flex items-center justify-between gap-3">
                      <p className="font-medium text-[#10231f]">{item.section}</p>
                      <Badge className={priorityClass(item.priority)}>{item.priority}</Badge>
                    </div>
                    <p className="mt-3 text-sm leading-6 text-[#9a3f32]">{item.currentIssue}</p>
                    <p className="mt-3 text-sm leading-6 text-[#526561]">{item.suggestedRewrite}</p>
                    {item.keywordsToAdd?.length ? (
                      <div className="mt-3 flex flex-wrap gap-2">
                        {item.keywordsToAdd.map((keyword) => (
                          <Badge key={keyword} variant="outline" className="border-[#cfd9d3] text-[#35504b]">
                            {keyword}
                          </Badge>
                        ))}
                      </div>
                    ) : null}
                  </div>
                ))}
              </CardContent>
            </Card>

            <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
              <Card className="border-[#dfe6dd] bg-white/90">
                <CardHeader>
                  <CardTitle className="text-[#10231f]">Suggested bullet rewrites</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {analysis.rewrittenBullets.map((item, index) => (
                    <div key={`${item.targetSection}-${index}`} className="rounded-md border border-[#dfe6dd] bg-[#fbfcf9] p-4">
                      <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#61746f]">
                        {item.targetSection}
                      </p>
                      <p className="mt-3 text-sm leading-6 text-[#10231f]">{item.after}</p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {item.keywords.map((keyword) => (
                          <Badge key={keyword} className="border-[#d6e1d8] bg-[#eef4ee] text-[#197568]">
                            {keyword}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <div className="space-y-6">
                <Card className="border-[#dfe6dd] bg-white/90">
                  <CardHeader>
                    <CardTitle className="text-[#10231f]">ATS checks</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {analysis.atsChecks.map((item) => (
                      <div key={item.label} className="rounded-md border border-[#dfe6dd] bg-[#fbfcf9] p-3">
                        <div className="flex items-center justify-between gap-3">
                          <p className="text-sm font-medium text-[#10231f]">{item.label}</p>
                          <Badge
                            className={
                              item.status === "pass"
                                ? "border-[#d6e1d8] bg-[#eef4ee] text-[#197568]"
                                : "border-[#ebd6b3] bg-[#fff5e5] text-[#8f5a1e]"
                            }
                          >
                            {item.status}
                          </Badge>
                        </div>
                        <p className="mt-2 text-xs leading-5 text-[#61746f]">{item.note}</p>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                <Card className="border-[#dfe6dd] bg-white/90">
                  <CardHeader>
                    <CardTitle className="text-[#10231f]">Next steps</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    {analysis.nextSteps.map((step, index) => (
                      <div key={step} className="flex gap-3 rounded-md bg-[#fbfcf9] p-3 text-sm text-[#526561]">
                        <span className="font-semibold text-[#197568]">{index + 1}</span>
                        {step}
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>
            </div>
          </section>
        )}
      </div>
    </main>
  )
}
