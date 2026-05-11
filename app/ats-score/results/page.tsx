"use client"

import { useEffect, useMemo, useState } from "react"
import Link from "next/link"
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  Gauge,
  RotateCcw,
  ShieldAlert,
  Target,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ATS_RESULT_STORAGE_KEY, type AtsKeywordItem, type AtsResultPayload } from "@/lib/ats-types"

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

function statusClass(status: string) {
  if (status === "pass") return "border-[#d6e1d8] bg-[#eef4ee] text-[#197568]"
  if (status === "missing") return "border-[#e5c4bc] bg-[#f8e8e4] text-[#9a3f32]"
  return "border-[#ebd6b3] bg-[#fff5e5] text-[#8f5a1e]"
}

function formatLabel(value: string) {
  return value
    .replace(/-/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase())
    .trim()
}

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
}

function uniqueKeywords(items: AtsKeywordItem[]) {
  const seen = new Set<string>()
  return items.filter((item) => {
    const keyword = item.keyword?.trim()
    if (!keyword) return false
    const key = keyword.toLowerCase()
    if (seen.has(key)) return false
    seen.add(key)
    return true
  })
}

function keywordButtonClass(type: "matched" | "missing" | "weak", isActive: boolean) {
  const base =
    "whitespace-nowrap rounded-full border px-3.5 py-2 text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-[#197568]/25"
  if (isActive) return `${base} border-[#197568] bg-[#197568] text-white shadow-sm`
  if (type === "matched") return `${base} border-[#cfe2d8] bg-[#f4faf7] text-[#197568] hover:bg-[#e7f2ed]`
  if (type === "missing") return `${base} border-[#e5c4bc] bg-[#fbf0ed] text-[#9a3f32] hover:bg-[#f8e8e4]`
  return `${base} border-[#ebd6b3] bg-[#fff8ec] text-[#8f5a1e] hover:bg-[#fff1d8]`
}

function HighlightedResume({ text, keyword }: { text: string; keyword: string }) {
  const parts = useMemo(() => {
    if (!keyword.trim()) return [text]
    return text.split(new RegExp(`(${escapeRegExp(keyword.trim())})`, "gi"))
  }, [text, keyword])

  useEffect(() => {
    if (!keyword.trim()) return
    window.setTimeout(() => {
      document
        .querySelector("[data-first-keyword-highlight='true']")
        ?.scrollIntoView({ behavior: "smooth", block: "center" })
    }, 50)
  }, [keyword])

  if (!keyword.trim()) {
    return <>{text}</>
  }

  let firstMatch = true
  const keywordLower = keyword.trim().toLowerCase()

  return (
    <>
      {parts.map((part, index) => {
        const isMatch = part.toLowerCase() === keywordLower
        if (!isMatch) return <span key={`${part}-${index}`}>{part}</span>

        const isFirst = firstMatch
        firstMatch = false
        return (
          <mark
            key={`${part}-${index}`}
            data-first-keyword-highlight={isFirst ? "true" : undefined}
            className="rounded bg-[#fff0a8] px-1 py-0.5 text-[#10231f] ring-1 ring-[#d6b84f]/40"
          >
            {part}
          </mark>
        )
      })}
    </>
  )
}

export default function AtsResultsPage() {
  const [payload, setPayload] = useState<AtsResultPayload | null>(null)
  const [activeKeyword, setActiveKeyword] = useState("")

  useEffect(() => {
    const raw = sessionStorage.getItem(ATS_RESULT_STORAGE_KEY)
    if (!raw) return

    try {
      setPayload(JSON.parse(raw) as AtsResultPayload)
    } catch {
      sessionStorage.removeItem(ATS_RESULT_STORAGE_KEY)
    }
  }, [])

  const analysis = payload?.analysis
  const resumeText = payload?.extractedResumeText || ""
  const keywordFound = activeKeyword
    ? resumeText.toLowerCase().includes(activeKeyword.toLowerCase())
    : false

  if (!payload || !analysis) {
    return (
      <main className="blud-page blud-soft-bg blud-grid-bg flex min-h-screen items-center justify-center px-4">
        <Card className="max-w-lg border-[#dfe6dd] bg-white/90 text-center shadow-[0_18px_60px_rgba(23,43,39,0.08)]">
          <CardContent className="p-8">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-md bg-[#eef4ee]">
              <FileText className="h-6 w-6 text-[#197568]" />
            </div>
            <h1 className="mt-5 text-2xl font-semibold text-[#10231f]">No ATS Report Found</h1>
            <p className="mt-3 text-sm leading-6 text-[#61746f]">
              Run a resume analysis first, then the completed report will open here.
            </p>
            <Button asChild className="mt-6 blud-action">
              <Link href="/ats-score">
                <RotateCcw className="h-4 w-4" />
                Start New Analysis
              </Link>
            </Button>
          </CardContent>
        </Card>
      </main>
    )
  }

  const keywordGroups: Array<{
    title: string
    type: "matched" | "missing" | "weak"
    icon: typeof CheckCircle2
    items: AtsKeywordItem[]
    iconClass: string
  }> = [
    {
      title: "Matched Keywords",
      type: "matched",
      icon: CheckCircle2,
      items: uniqueKeywords(analysis.keywordAnalysis.matched).slice(0, 18),
      iconClass: "text-[#197568]",
    },
    {
      title: "Missing Keywords",
      type: "missing",
      icon: AlertCircle,
      items: uniqueKeywords(analysis.keywordAnalysis.missing).slice(0, 18),
      iconClass: "text-[#9a3f32]",
    },
    {
      title: "Weak Keywords",
      type: "weak",
      icon: ShieldAlert,
      items: uniqueKeywords(analysis.keywordAnalysis.weak).slice(0, 18),
      iconClass: "text-[#8f5a1e]",
    },
  ]
  const pageShell = "mx-auto w-full max-w-[1760px] px-4 sm:px-6 lg:px-8 2xl:px-10"

  return (
    <main className="blud-page blud-soft-bg blud-grid-bg min-h-screen">
      <div className="border-b border-[#dfe6dd]/80 bg-[#f9fbf7]/90 backdrop-blur-xl">
        <div className={`${pageShell} flex h-16 items-center justify-between`}>
          <Link href="/" className="flex items-center gap-3">
            <img src="/blud-logo.png" alt="Blud AI" className="h-9 w-9 rounded-md object-contain" />
            <span className="text-sm font-semibold tracking-wide text-[#172b27]">Blud AI</span>
          </Link>
          <Button asChild variant="outline" className="whitespace-nowrap border-[#cfd9d3] bg-white text-[#223532]">
            <Link href="/ats-score">
              <RotateCcw className="h-4 w-4" />
              New Analysis
            </Link>
          </Button>
        </div>
      </div>

      <div className={`${pageShell} py-8`}>
        <Link
          href="/ats-score"
          className="mb-8 inline-flex items-center gap-2 whitespace-nowrap text-sm font-medium text-[#526561] transition-colors hover:text-[#123b35]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to ATS Input
        </Link>

        {analysis.warnings?.length ? (
          <div className="mb-6 rounded-md border border-[#ebd6b3] bg-[#fff5e5] p-4 text-sm leading-6 text-[#795f39]">
            {analysis.warnings.map((warning) => (
              <div key={warning} className="flex gap-2">
                <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" />
                {warning}
              </div>
            ))}
          </div>
        ) : null}

        <section className="blud-fade-up grid gap-6 lg:grid-cols-[minmax(0,1fr)_260px] xl:grid-cols-[minmax(0,1fr)_320px] lg:items-stretch">
          <div className="min-w-0">
            <span className="blud-badge">
              <Target className="h-3.5 w-3.5 text-[#197568]" />
              ATS Match Report
            </span>
            <h1 className="mt-5 text-balance text-4xl font-semibold leading-tight tracking-tight text-[#10201d]">
              {payload.role || "Target Role"}
              {payload.company ? ` at ${payload.company}` : ""}
            </h1>
            <p className="mt-4 max-w-5xl text-base leading-7 text-[#526561]">{analysis.summary}</p>
          </div>

          <Card className="blud-card-motion border-[#dfe6dd] bg-white/90 shadow-[0_18px_60px_rgba(23,43,39,0.08)]">
            <CardContent className="p-6 text-center">
              <div
                className="mx-auto flex h-36 w-36 items-center justify-center rounded-full"
                style={{
                  background: `conic-gradient(${scoreColor(analysis.atsScore)} ${analysis.atsScore * 3.6}deg, #e8efea 0deg)`,
                }}
              >
                <div className="flex h-28 w-28 flex-col items-center justify-center rounded-full bg-white">
                  <span className="text-4xl font-semibold text-[#10231f]">{analysis.atsScore}</span>
                  <span className="mt-1 text-[10px] font-medium uppercase tracking-[0.2em] text-[#61746f]">
                    ATS Score
                  </span>
                </div>
              </div>
              <Badge className="mt-4 border-[#d6e1d8] bg-[#eef4ee] text-[#197568]">
                {formatLabel(analysis.matchLevel)} Match
              </Badge>
              <p className="mt-4 text-xs text-[#8a9a95]">
                Provider: {analysis.provider} / {analysis.model}
              </p>
            </CardContent>
          </Card>
        </section>

        <section className="mt-8 grid gap-6 xl:grid-cols-[minmax(0,1.35fr)_minmax(430px,0.75fr)] 2xl:grid-cols-[minmax(0,1.75fr)_minmax(560px,0.9fr)]">
          <div className="space-y-6">
            <div className="grid gap-4 2xl:grid-cols-3">
              {keywordGroups.map(({ title, type, icon: Icon, items, iconClass }) => (
                <Card key={title} className="blud-card-motion blud-fade-up blud-delay-1 border-[#dfe6dd] bg-white/90">
                  <CardHeader className="pb-3">
                    <CardTitle className="flex items-center gap-2 text-lg text-[#10231f]">
                      <Icon className={`h-4 w-4 ${iconClass}`} />
                      {title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    {items.length ? (
                      <div className="flex flex-wrap gap-2.5">
                        {items.map((item) => (
                          <button
                            key={`${type}-${item.keyword}`}
                            type="button"
                            onClick={() => setActiveKeyword(item.keyword)}
                            className={keywordButtonClass(type, activeKeyword.toLowerCase() === item.keyword.toLowerCase())}
                          >
                            {item.keyword}
                          </button>
                        ))}
                      </div>
                    ) : (
                      <p className="text-sm text-[#61746f]">No keywords returned.</p>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="grid gap-6 xl:grid-cols-2">
              <Card className="blud-card-motion border-[#dfe6dd] bg-white/90">
                <CardHeader>
                  <CardTitle className="text-[#10231f]">Strong Points</CardTitle>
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

              <Card className="blud-card-motion border-[#dfe6dd] bg-white/90">
                <CardHeader>
                  <CardTitle className="text-[#10231f]">Weak Points</CardTitle>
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

            <Card className="blud-card-motion border-[#dfe6dd] bg-white/90">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-[#10231f]">
                  <ClipboardCheck className="h-5 w-5 text-[#197568]" />
                  Changes Needed
                </CardTitle>
              </CardHeader>
              <CardContent className="grid gap-4 lg:grid-cols-2 2xl:grid-cols-3">
                {analysis.changeRecommendations.map((item, index) => (
                  <div key={`${item.section}-${index}`} className="rounded-md border border-[#dfe6dd] bg-[#fbfcf9] p-4">
                    <div className="flex items-center justify-between gap-3">
                      <p className="font-medium text-[#10231f]">{item.section}</p>
                      <Badge className={priorityClass(item.priority)}>{formatLabel(item.priority)}</Badge>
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

            <div className="grid gap-6 xl:grid-cols-[1.25fr_0.75fr]">
              <Card className="blud-card-motion border-[#dfe6dd] bg-white/90">
                <CardHeader>
                  <CardTitle className="text-[#10231f]">Suggested Bullet Rewrites</CardTitle>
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

              <Card className="blud-card-motion border-[#dfe6dd] bg-white/90">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-[#10231f]">
                    <Gauge className="h-5 w-5 text-[#197568]" />
                    ATS Checks
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {analysis.atsChecks.map((item) => (
                    <div key={item.label} className="rounded-md border border-[#dfe6dd] bg-[#fbfcf9] p-3">
                      <div className="flex items-center justify-between gap-3">
                        <p className="text-sm font-medium text-[#10231f]">{item.label}</p>
                        <Badge className={statusClass(item.status)}>{formatLabel(item.status)}</Badge>
                      </div>
                      <p className="mt-2 text-xs leading-5 text-[#61746f]">{item.note}</p>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            <div className="grid gap-6 xl:grid-cols-2">
              <Card className="blud-card-motion border-[#dfe6dd] bg-white/90">
                <CardHeader>
                  <CardTitle className="text-[#10231f]">Next Steps</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  {analysis.nextSteps.map((step, index) => (
                    <div key={step} className="flex gap-3 rounded-md bg-[#fbfcf9] p-3 text-sm leading-6 text-[#526561]">
                      <span className="font-semibold text-[#197568]">{index + 1}</span>
                      {step}
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card className="blud-card-motion border-[#dfe6dd] bg-white/90">
                <CardHeader>
                  <CardTitle className="text-[#10231f]">Recruiter Notes</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  {analysis.recruiterNotes.map((note) => (
                    <div key={note} className="rounded-md bg-[#fbfcf9] p-3 text-sm leading-6 text-[#526561]">
                      {note}
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </div>

          <aside className="xl:sticky xl:top-24 xl:self-start">
            <Card className="blud-fade-up blud-delay-2 border-[#dfe6dd] bg-white/95 shadow-[0_18px_60px_rgba(23,43,39,0.08)]">
              <CardHeader className="pb-4">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <CardTitle className="text-[#10231f]">Extracted Resume</CardTitle>
                    {payload.resumeFileName ? (
                      <p className="mt-1 flex items-center gap-2 text-xs text-[#61746f]">
                        <FileText className="h-3.5 w-3.5" />
                        {payload.resumeFileName}
                      </p>
                    ) : null}
                  </div>
                  {activeKeyword ? (
                    <Badge
                      className={
                        keywordFound
                          ? "border-[#d6e1d8] bg-[#eef4ee] text-[#197568]"
                          : "border-[#e5c4bc] bg-[#f8e8e4] text-[#9a3f32]"
                      }
                    >
                      {keywordFound ? "Found" : "Not Found"}
                    </Badge>
                  ) : null}
                </div>
              </CardHeader>
              <CardContent>
                {activeKeyword ? (
                  <div className="mb-3 flex flex-wrap items-center gap-2 text-sm">
                    <span className="text-[#61746f]">Selected Keyword:</span>
                    <button
                      type="button"
                      onClick={() => setActiveKeyword("")}
                      className="whitespace-nowrap rounded-full border border-[#197568] bg-[#197568] px-3 py-1 text-xs font-medium text-white"
                    >
                      {activeKeyword}
                    </button>
                  </div>
                ) : null}
                <div className="max-h-[76vh] overflow-auto rounded-md border border-[#dfe6dd] bg-[#fbfcf9] p-5">
                  <pre className="whitespace-pre-wrap break-words font-sans text-[15px] leading-8 text-[#223532]"><HighlightedResume text={resumeText || "No readable resume text was returned."} keyword={activeKeyword} /></pre>
                </div>
              </CardContent>
            </Card>
          </aside>
        </section>
      </div>
    </main>
  )
}
