"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { ArrowRight, BookOpenCheck, BriefcaseBusiness, Gauge, Layers3, Sparkles } from "lucide-react"
import Head from "next/head"

const previewPhases = [
  "Profile",
  "Skill gap",
  "Foundation",
  "Workflow",
  "Portfolio",
  "Specialize",
  "Interview",
]

export default function EnterPage() {
  const [showContent, setShowContent] = useState(false)

  useEffect(() => {
    document.title = "Blud AI - Career Roadmap Generator"

    const checkAuth = async () => {
      const { supabase } = await import("@/lib/supabase-client")
      if (!supabase) return
      const {
        data: { session },
      } = await supabase.auth.getSession()

      if (session?.user) {
        window.location.href = "/dashboard"
      }
    }

    checkAuth()

    const timer = setTimeout(() => setShowContent(true), 180)
    return () => clearTimeout(timer)
  }, [])

  return (
    <>
      <Head>
        <title>Blud AI - Career Roadmap Generator</title>
        <link rel="icon" href="/blud-logo.png" />
      </Head>

      <main className="blud-page blud-soft-bg overflow-hidden">
        <section className="relative min-h-screen blud-grid-bg">
          <div className="absolute inset-x-0 top-0 z-10 border-b border-[#dfe6dd]/80 bg-[#f9fbf7]/80 backdrop-blur-xl">
            <div className="blud-shell flex h-16 items-center justify-between">
              <button onClick={() => (window.location.href = "/")} className="flex items-center gap-3">
                <img src="/blud-logo.png" alt="Blud AI" className="h-9 w-9 rounded-md object-contain" />
                <span className="text-sm font-semibold tracking-wide text-[#172b27]">Blud AI</span>
              </button>
              <div className="flex items-center gap-3">
                <Button
                  variant="ghost"
                  onClick={() => (window.location.href = "/about")}
                  className="hidden text-[#526561] hover:bg-white/60 hover:text-[#10231f] sm:inline-flex"
                >
                  About
                </Button>
                <Button
                  variant="ghost"
                  onClick={() => (window.location.href = "/ats-score")}
                  className="hidden text-[#526561] hover:bg-white/60 hover:text-[#10231f] md:inline-flex"
                >
                  ATS Score
                </Button>
                <Button
                  variant="outline"
                  onClick={() => (window.location.href = "/auth/login")}
                  className="hidden border-[#cfd9d3] bg-white/70 text-[#233b37] hover:bg-white sm:inline-flex"
                >
                  Sign in
                </Button>
                <Button onClick={() => (window.location.href = "/auth/signup")} className="blud-action">
                  Get started
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>

          <div className="blud-shell relative flex min-h-screen flex-col justify-center pb-20 pt-28">
            <div
              className={`mx-auto max-w-5xl text-center transition-all duration-700 ${
                showContent ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
              }`}
            >
              <div className="mb-6 flex justify-center">
                <span className="blud-badge">
                  <Sparkles className="h-3.5 w-3.5 text-[#197568]" />
                  AI career planning with verified resources
                </span>
              </div>
              <h1 className="mx-auto max-w-4xl text-balance text-5xl font-semibold leading-[1.02] tracking-tight text-[#10201d] sm:text-6xl lg:text-7xl">
                Career roadmaps that feel built for one exact job.
              </h1>
              <p className="mx-auto mt-6 max-w-2xl text-pretty text-base leading-7 text-[#526561] sm:text-lg">
                Blud AI turns a job post, experience level, and optional resume into a focused learning path with
                milestones, portfolio projects, and source-backed resources.
              </p>
              <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Button
                  onClick={() => (window.location.href = "/auth/login")}
                  size="lg"
                  className="h-12 rounded-md bg-[#123b35] px-7 text-white shadow-[0_18px_40px_rgba(18,59,53,0.24)] hover:bg-[#0d2d28]"
                >
                  Build my roadmap
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => (window.location.href = "/ats-score")}
                  className="h-12 rounded-md border-[#cbd8d1] bg-white/75 px-7 text-[#203632] hover:bg-white"
                >
                  Check resume fit
                </Button>
              </div>
            </div>

            <div className="mx-auto mt-14 w-full max-w-6xl">
              <div className="blud-panel overflow-hidden p-4 sm:p-5">
                <div className="rounded-md border border-[#dbe4de] bg-[#fbfcf9]">
                  <div className="flex flex-col gap-6 border-b border-[#dbe4de] p-5 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#61746f]">Roadmap Preview</p>
                      <h2 className="mt-2 text-xl font-semibold text-[#132521]">AI Engineer at target company</h2>
                    </div>
                    <div className="grid grid-cols-3 gap-2 text-center sm:min-w-[360px]">
                      {[
                        ["7", "phases"],
                        ["34", "milestones"],
                        ["12", "projects"],
                      ].map(([value, label]) => (
                        <div key={label} className="rounded-md border border-[#dfe6dd] bg-white px-4 py-3">
                          <p className="text-lg font-semibold text-[#123b35]">{value}</p>
                          <p className="text-xs text-[#6a7b76]">{label}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="grid gap-0 lg:grid-cols-[0.9fr_1.4fr]">
                    <div className="border-b border-[#dbe4de] p-5 lg:border-b-0 lg:border-r">
                      <div className="space-y-3">
                        {[
                          ["Resume profile", "Current strengths and gaps mapped to the role"],
                          ["Project buildout", "Deliverables, source links, and portfolio proof"],
                          ["Interview readiness", "Stories, practice, and company-specific prep"],
                        ].map(([title, description], index) => (
                          <div key={title} className="flex gap-3 rounded-md bg-white p-4 shadow-sm">
                            <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#e7f2ed] text-sm font-semibold text-[#197568]">
                              {index + 1}
                            </div>
                            <div>
                              <p className="text-sm font-medium text-[#1f3531]">{title}</p>
                              <p className="mt-1 text-xs leading-5 text-[#657873]">{description}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="p-5">
                      <div className="grid gap-3 sm:grid-cols-2">
                        {previewPhases.map((phase, index) => (
                          <div
                            key={phase}
                            className="rounded-md border border-[#dfe6dd] bg-white p-4 shadow-[0_8px_24px_rgba(17,41,36,0.05)]"
                          >
                            <div className="flex items-center justify-between">
                              <p className="text-sm font-medium text-[#1f3531]">{phase}</p>
                              <span className="text-xs text-[#8a9a95]">0{index + 1}</span>
                            </div>
                            <div className="mt-4 h-1.5 rounded-full bg-[#edf2ee]">
                              <div
                                className="h-1.5 rounded-full bg-[#197568]"
                                style={{ width: `${Math.min(92, 42 + index * 8)}%` }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid gap-3 py-12 md:grid-cols-2 lg:grid-cols-4">
              {[
                [BriefcaseBusiness, "Job-specific", "Plans are shaped around the target role and company."],
                [Gauge, "ATS scoring", "Compare a resume against a live job description before applying."],
                [BookOpenCheck, "Source-backed", "Resources are deduped and matched to each phase."],
                [Layers3, "Project-led", "Every plan includes build ideas and deliverables."],
              ].map(([Icon, title, text]) => {
                const FeatureIcon = Icon as typeof BriefcaseBusiness
                return (
                  <div key={title as string} className="rounded-md border border-[#dfe6dd] bg-white/70 p-5">
                    <FeatureIcon className="h-5 w-5 text-[#197568]" />
                    <p className="mt-4 text-sm font-semibold text-[#172b27]">{title as string}</p>
                    <p className="mt-2 text-sm leading-6 text-[#61746f]">{text as string}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </section>
      </main>
    </>
  )
}
