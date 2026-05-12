import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, BadgeCheck, Building2, GraduationCap, ShieldCheck } from "lucide-react"

import { Button } from "@/components/ui/button"
import { enterpriseModules, enterpriseRoles } from "@/lib/enterprise"

export const metadata: Metadata = {
  title: "Enterprise - Blud AI",
  description: "Enterprise testing track for university subscriptions, resume templates, company job portals, and proctored exams.",
}

export default function EnterprisePage() {
  return (
    <main className="blud-page blud-soft-bg overflow-hidden">
      <section className="relative min-h-screen blud-grid-bg">
        <div className="border-b border-[#dfe6dd]/80 bg-[#f9fbf7]/90 backdrop-blur-xl">
          <div className="blud-wide-shell flex h-16 items-center justify-between">
            <Link href="/" className="flex min-w-0 items-center gap-3">
              <img src="/blud-logo.png" alt="Blud AI" className="h-9 w-9 shrink-0 rounded-md object-contain" />
              <span className="whitespace-nowrap text-sm font-semibold tracking-wide text-[#172b27]">Blud AI</span>
            </Link>
            <div className="flex items-center gap-3">
              <Link href="/ats-score" className="hidden text-sm font-medium text-[#526561] hover:text-[#10231f] md:inline-flex">
                ATS Score
              </Link>
              <Button asChild className="blud-action">
                <Link href="/enterprise/admin">
                  Admin Preview
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>

        <div className="blud-wide-shell py-12 lg:py-16">
          <div className="grid gap-8 xl:grid-cols-[minmax(0,1.12fr)_minmax(420px,0.58fr)] xl:items-end">
            <div className="blud-fade-up">
              <span className="blud-badge">
                <ShieldCheck className="h-3.5 w-3.5 text-[#197568]" />
                Enterprise Testing Branch
              </span>
              <h1 className="mt-6 max-w-[1120px] text-balance text-[clamp(3rem,5.5vw,6.8rem)] font-semibold leading-[0.96] tracking-tight text-[#10201d]">
                Enterprise Access for Universities and Companies.
              </h1>
              <p className="mt-7 max-w-[920px] text-lg leading-8 text-[#526561] sm:text-xl">
                This branch separates enterprise workflows from the consumer product: university subscriptions with
                approved resume templates, and company job portals with roadmap gates and proctored exams.
              </p>
            </div>

            <div className="blud-fade-up blud-delay-1 grid gap-3">
              {[
                ["Platform Owner", "Global control over enterprise tenants and admins"],
                ["University Admin", "Templates, domains, students, and subscriptions"],
                ["Company Admin", "Jobs, exams, thresholds, and candidate pipelines"],
              ].map(([title, text]) => (
                <div key={title} className="blud-card-motion rounded-md border border-[#dfe6dd] bg-white/82 p-5">
                  <p className="text-sm font-semibold text-[#172b27]">{title}</p>
                  <p className="mt-2 text-sm leading-6 text-[#61746f]">{text}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-10 grid gap-5 xl:grid-cols-2">
            {enterpriseModules.map(({ title, eyebrow, description, href, icon: Icon, metrics }, index) => (
              <Link
                key={title}
                href={href}
                className={`blud-card-motion blud-fade-up blud-delay-${index + 1} block overflow-hidden rounded-md border border-[#dfe6dd] bg-white/90 shadow-[0_18px_60px_rgba(23,43,39,0.08)]`}
              >
                <div className="grid gap-6 p-6 lg:grid-cols-[auto_minmax(0,1fr)] lg:p-7">
                  <div className="flex h-14 w-14 items-center justify-center rounded-md bg-[#e7f2ed] text-[#197568]">
                    <Icon className="h-7 w-7" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#61746f]">{eyebrow}</p>
                    <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#10201d]">{title}</h2>
                    <p className="mt-4 max-w-2xl text-base leading-7 text-[#526561]">{description}</p>
                  </div>
                </div>
                <div className="grid border-t border-[#dfe6dd] bg-[#fbfcf9] sm:grid-cols-3">
                  {metrics.map(({ label, value }) => (
                    <div key={label} className="border-[#dfe6dd] p-5 sm:border-r last:sm:border-r-0">
                      <p className="text-xs text-[#61746f]">{label}</p>
                      <p className="mt-1 whitespace-nowrap text-lg font-semibold text-[#123b35]">{value}</p>
                    </div>
                  ))}
                </div>
              </Link>
            ))}
          </div>

          <section className="mt-10 rounded-md border border-[#dfe6dd] bg-[#10231f] p-6 text-white shadow-[0_24px_90px_rgba(23,43,39,0.16)] lg:p-8">
            <div className="grid gap-8 lg:grid-cols-[minmax(0,0.72fr)_minmax(0,1.28fr)] lg:items-start">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs font-medium text-[#cde8df]">
                  <BadgeCheck className="h-3.5 w-3.5" />
                  Permission Model
                </span>
                <h2 className="mt-5 max-w-xl text-3xl font-semibold leading-tight">Admin hierarchy for the test build.</h2>
              </div>
              <div className="grid gap-3 md:grid-cols-3">
                {enterpriseRoles.map(({ title, badge, description, icon: Icon }) => (
                  <div key={title} className="rounded-md border border-white/10 bg-white/[0.07] p-5">
                    <Icon className="h-5 w-5 text-[#9ed6c9]" />
                    <p className="mt-4 text-sm font-semibold">{title}</p>
                    <p className="mt-1 text-xs text-[#9fb9b2]">{badge}</p>
                    <p className="mt-3 text-sm leading-6 text-[#c8d8d3]">{description}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <div className="mt-8 grid gap-3 md:grid-cols-2">
            <Button asChild className="h-14 rounded-md bg-[#123b35] text-white hover:bg-[#0d2d28]">
              <Link href="/enterprise/university">
                <GraduationCap className="h-4 w-4" />
                University Flow
              </Link>
            </Button>
            <Button asChild variant="outline" className="h-14 rounded-md border-[#cfd9d3] bg-white/75 text-[#223532] hover:bg-white">
              <Link href="/enterprise/company">
                <Building2 className="h-4 w-4" />
                Company Flow
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </main>
  )
}

