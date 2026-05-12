import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft, ArrowRight, BriefcaseBusiness, ClipboardCheck, Gauge, ShieldCheck } from "lucide-react"

import { Button } from "@/components/ui/button"
import { companyWorkflow } from "@/lib/enterprise"

export const metadata: Metadata = {
  title: "Company Enterprise - Blud AI",
  description: "Company hiring portal model with roadmap gates, proctored exams, and automatic candidate filtering.",
}

export default function CompanyEnterprisePage() {
  return (
    <main className="blud-page blud-soft-bg blud-grid-bg min-h-screen">
      <div className="blud-wide-shell py-8 lg:py-12">
        <Link href="/enterprise" className="inline-flex items-center gap-2 text-sm font-medium text-[#526561] hover:text-[#123b35]">
          <ArrowLeft className="h-4 w-4" />
          Back to Enterprise
        </Link>

        <section className="mt-8 grid gap-8 xl:grid-cols-[minmax(0,1fr)_minmax(460px,0.56fr)] xl:items-end">
          <div className="blud-fade-up">
            <span className="blud-badge">
              <BriefcaseBusiness className="h-3.5 w-3.5 text-[#197568]" />
              Company Enterprise
            </span>
            <h1 className="mt-6 max-w-[1120px] text-balance text-[clamp(2.8rem,5vw,5.8rem)] font-semibold leading-[0.98] tracking-tight text-[#10201d]">
              Job portals with roadmap gates and proctored exams.
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-[#526561]">
              Companies can create role-specific application tracks. Candidates apply, complete the required roadmap,
              sit for a proctored exam, and only high scorers move forward.
            </p>
          </div>

          <div className="blud-fade-up blud-delay-1 rounded-md border border-[#dfe6dd] bg-white/90 p-6 shadow-[0_18px_60px_rgba(23,43,39,0.08)]">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#61746f]">Filtering Rule</p>
            <div className="mt-5 flex items-end gap-4">
              <p className="text-7xl font-semibold tracking-tight text-[#123b35]">90%</p>
              <p className="pb-3 text-sm leading-6 text-[#61746f]">or higher in the proctored exam moves forward.</p>
            </div>
            <div className="mt-6 grid gap-3">
              {["Identity check", "Timed assessment", "Integrity flags", "Recruiter shortlist"].map((item) => (
                <div key={item} className="flex items-center gap-3 rounded-md border border-[#dfe6dd] bg-[#fbfcf9] p-3">
                  <ShieldCheck className="h-4 w-4 text-[#197568]" />
                  <span className="text-sm font-medium text-[#172b27]">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mt-10 grid gap-5 lg:grid-cols-4">
          {companyWorkflow.map((step, index) => (
            <div key={step.title} className="blud-card-motion rounded-md border border-[#dfe6dd] bg-white/85 p-5">
              <div className="flex h-9 w-9 items-center justify-center rounded-md bg-[#e7f2ed] text-sm font-semibold text-[#197568]">
                {index + 1}
              </div>
              <h2 className="mt-5 text-base font-semibold text-[#10231f]">{step.title}</h2>
              <p className="mt-3 text-sm leading-6 text-[#61746f]">{step.description}</p>
            </div>
          ))}
        </section>

        <section className="mt-8 overflow-hidden rounded-md border border-[#dfe6dd] bg-white/90 shadow-[0_18px_60px_rgba(23,43,39,0.08)]">
          <div className="grid border-b border-[#dfe6dd] bg-[#fbfcf9] p-5 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#61746f]">Application Pipeline</p>
              <h2 className="mt-2 text-2xl font-semibold text-[#10201d]">Company Admin Console</h2>
            </div>
            <Button asChild className="mt-4 rounded-md bg-[#123b35] text-white hover:bg-[#0d2d28] lg:mt-0">
              <Link href="/enterprise/admin">
                Open Admin Preview
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
          <div className="grid gap-0 lg:grid-cols-4">
            {[
              ["Applied", "128", "Candidates started application"],
              ["Roadmap Complete", "74", "Candidates completed proof work"],
              ["Exam Passed", "31", "Candidates scored 90% or higher"],
              ["Review Queue", "18", "Candidates ready for recruiter review"],
            ].map(([label, value, text], index) => (
              <div key={label} className="border-b border-[#dfe6dd] p-6 last:border-b-0 lg:border-b-0 lg:border-r last:lg:border-r-0">
                {index === 0 ? <BriefcaseBusiness className="h-5 w-5 text-[#197568]" /> : index === 1 ? <ClipboardCheck className="h-5 w-5 text-[#197568]" /> : <Gauge className="h-5 w-5 text-[#197568]" />}
                <p className="mt-5 text-3xl font-semibold text-[#123b35]">{value}</p>
                <p className="mt-2 text-sm font-semibold text-[#10231f]">{label}</p>
                <p className="mt-2 text-sm leading-6 text-[#61746f]">{text}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}

