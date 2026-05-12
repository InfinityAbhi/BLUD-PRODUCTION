"use client"

import { useEffect, useState } from "react"
import Head from "next/head"
import { ArrowRight, BookOpenCheck, BriefcaseBusiness, Building2, Gauge, Layers3, Sparkles } from "lucide-react"

import { Button } from "@/components/ui/button"

const previewPhases = [
  ["Profile", "Resume and level scan"],
  ["Skill Gap", "Missing capabilities"],
  ["Foundation", "Core learning path"],
  ["Workflow", "Tools and systems"],
  ["Portfolio", "Proof projects"],
  ["Specialize", "Role-specific depth"],
  ["Interview", "Hiring readiness"],
]

const featureCards = [
  [BriefcaseBusiness, "Job-Specific", "Plans are shaped around the target role, company, and experience level."],
  [Gauge, "ATS Scoring", "Compare a resume against a live job description before applying."],
  [BookOpenCheck, "Source-Backed", "Resources are deduped and matched to each phase of the roadmap."],
  [Layers3, "Project-Led", "Every plan includes build ideas, deliverables, and portfolio proof."],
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

    const timer = setTimeout(() => setShowContent(true), 160)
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
          <div className="absolute inset-x-0 top-0 z-10 border-b border-[#dfe6dd]/80 bg-[#f9fbf7]/88 backdrop-blur-xl">
            <div className="blud-wide-shell flex h-16 items-center justify-between">
              <button onClick={() => (window.location.href = "/")} className="flex min-w-0 items-center gap-3">
                <img src="/blud-logo.png" alt="Blud AI" className="h-9 w-9 shrink-0 rounded-md object-contain" />
                <span className="whitespace-nowrap text-sm font-semibold tracking-wide text-[#172b27]">Blud AI</span>
              </button>
              <div className="flex shrink-0 items-center gap-2 sm:gap-3">
                <Button
                  variant="ghost"
                  onClick={() => (window.location.href = "/about")}
                  className="hidden whitespace-nowrap text-[#526561] hover:bg-white/60 hover:text-[#10231f] sm:inline-flex"
                >
                  About
                </Button>
                <Button
                  variant="ghost"
                  onClick={() => (window.location.href = "/ats-score")}
                  className="hidden whitespace-nowrap text-[#526561] hover:bg-white/60 hover:text-[#10231f] md:inline-flex"
                >
                  ATS Score
                </Button>
                <Button
                  variant="ghost"
                  onClick={() => (window.location.href = "/enterprise")}
                  className="hidden whitespace-nowrap text-[#526561] hover:bg-white/60 hover:text-[#10231f] lg:inline-flex"
                >
                  Enterprise
                </Button>
                <Button
                  variant="outline"
                  onClick={() => (window.location.href = "/auth/login")}
                  className="hidden whitespace-nowrap border-[#cfd9d3] bg-white/70 text-[#233b37] hover:bg-white sm:inline-flex"
                >
                  Sign In
                </Button>
                <Button onClick={() => (window.location.href = "/auth/signup")} className="blud-action h-10 px-5">
                  Get Started
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>

          <div className="blud-wide-shell relative flex min-h-screen flex-col justify-center pb-16 pt-28">
            <div
              className={`max-w-[1240px] transition-all duration-700 ${
                showContent ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
              }`}
            >
              <span className="blud-badge whitespace-nowrap">
                <Sparkles className="h-3.5 w-3.5 text-[#197568]" />
                AI Career Planning with Verified Resources
              </span>
              <h1 className="mt-6 max-w-[1180px] text-balance text-[clamp(3.1rem,6vw,7.4rem)] font-semibold leading-[0.95] tracking-tight text-[#10201d]">
                Career Roadmaps Built for One Exact Job.
              </h1>
              <p className="mt-7 max-w-[920px] text-lg leading-8 text-[#526561] sm:text-xl">
                Blud AI turns a job post, experience level, and optional resume into a focused learning path with
                milestones, portfolio projects, and source-backed resources.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Button
                  onClick={() => (window.location.href = "/auth/login")}
                  size="lg"
                  className="h-14 min-h-14 whitespace-nowrap rounded-md bg-[#123b35] px-7 text-white shadow-[0_18px_40px_rgba(18,59,53,0.24)] transition-all hover:-translate-y-0.5 hover:bg-[#0d2d28]"
                >
                  Build My Roadmap
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => (window.location.href = "/ats-score")}
                  className="h-14 min-h-14 whitespace-nowrap rounded-md border-[#cbd8d1] bg-white/78 px-7 text-[#203632] shadow-sm transition-all hover:-translate-y-0.5 hover:bg-white"
                >
                  Check Resume Fit
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => (window.location.href = "/enterprise")}
                  className="h-14 min-h-14 whitespace-nowrap rounded-md border-[#cbd8d1] bg-white/78 px-7 text-[#203632] shadow-sm transition-all hover:-translate-y-0.5 hover:bg-white"
                >
                  Enterprise Preview
                  <Building2 className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <div className="mt-12 grid gap-5 xl:grid-cols-[minmax(360px,0.58fr)_minmax(760px,1.42fr)]">
              <div className="blud-fade-up blud-delay-1 rounded-md border border-[#dfe6dd] bg-white/82 p-5 shadow-[0_18px_60px_rgba(23,43,39,0.08)] backdrop-blur-xl">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#61746f]">Planning Stack</p>
                <div className="mt-5 space-y-3">
                  {[
                    ["Resume Profile", "Current strengths and gaps mapped to the role"],
                    ["Project Buildout", "Deliverables, source links, and portfolio proof"],
                    ["Interview Readiness", "Stories, practice, and company-specific prep"],
                  ].map(([title, description], index) => (
                    <div key={title} className="blud-card-motion flex gap-3 rounded-md border border-[#dfe6dd] bg-white p-4">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[#e7f2ed] text-sm font-semibold text-[#197568]">
                        {index + 1}
                      </div>
                      <div className="min-w-0">
                        <p className="whitespace-nowrap text-sm font-semibold text-[#1f3531]">{title}</p>
                        <p className="mt-1 text-sm leading-6 text-[#657873]">{description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="blud-fade-up blud-delay-2 overflow-hidden rounded-md border border-[#dfe6dd] bg-white/90 shadow-[0_24px_90px_rgba(23,43,39,0.1)] backdrop-blur-xl">
                <div className="grid gap-5 border-b border-[#dbe4de] bg-[#fbfcf9] p-5 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#61746f]">Roadmap Preview</p>
                    <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#132521] lg:whitespace-nowrap">
                      AI Engineer at Target Company
                    </h2>
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-center sm:min-w-[360px] xl:min-w-[420px]">
                    {[
                      ["7", "Phases"],
                      ["34", "Milestones"],
                      ["12", "Projects"],
                    ].map(([value, label]) => (
                      <div key={label} className="rounded-md border border-[#dfe6dd] bg-white px-5 py-3">
                        <p className="text-xl font-semibold text-[#123b35]">{value}</p>
                        <p className="whitespace-nowrap text-xs text-[#6a7b76]">{label}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid gap-3 p-5 md:grid-cols-2 2xl:grid-cols-4">
                  {previewPhases.map(([phase, description], index) => (
                    <div
                      key={phase}
                      className="blud-card-motion rounded-md border border-[#dfe6dd] bg-white p-4 shadow-[0_8px_24px_rgba(17,41,36,0.05)]"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <p className="whitespace-nowrap text-sm font-semibold text-[#1f3531]">{phase}</p>
                        <span className="text-xs text-[#8a9a95]">0{index + 1}</span>
                      </div>
                      <p className="mt-3 min-h-10 text-sm leading-5 text-[#61746f]">{description}</p>
                      <div className="mt-4 h-1.5 rounded-full bg-[#edf2ee]">
                        <div
                          className="h-1.5 rounded-full bg-[#197568] transition-all duration-700"
                          style={{ width: `${Math.min(92, 42 + index * 8)}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid gap-3 py-10 md:grid-cols-2 xl:grid-cols-4">
              {featureCards.map(([Icon, title, text], index) => {
                const FeatureIcon = Icon as typeof BriefcaseBusiness
                return (
                  <div
                    key={title as string}
                    className={`blud-card-motion blud-fade-up blud-delay-${Math.min(index + 1, 3)} rounded-md border border-[#dfe6dd] bg-white/74 p-5`}
                  >
                    <FeatureIcon className="h-5 w-5 text-[#197568]" />
                    <p className="mt-4 whitespace-nowrap text-sm font-semibold text-[#172b27]">{title as string}</p>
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
