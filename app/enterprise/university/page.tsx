import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft, ArrowRight, FileText, GraduationCap, MailCheck, PenLine } from "lucide-react"

import { Button } from "@/components/ui/button"
import { universityWorkflow } from "@/lib/enterprise"

export const metadata: Metadata = {
  title: "University Enterprise - Blud AI",
  description: "University subscription model with domain access, admin templates, and student resume generation.",
}

export default function UniversityEnterprisePage() {
  return (
    <main className="blud-page blud-soft-bg blud-grid-bg min-h-screen">
      <div className="blud-wide-shell py-8 lg:py-12">
        <Link href="/enterprise" className="inline-flex items-center gap-2 text-sm font-medium text-[#526561] hover:text-[#123b35]">
          <ArrowLeft className="h-4 w-4" />
          Back to Enterprise
        </Link>

        <section className="mt-8 grid gap-8 xl:grid-cols-[minmax(0,0.9fr)_minmax(520px,0.7fr)] xl:items-stretch">
          <div className="blud-fade-up rounded-md border border-[#dfe6dd] bg-white/88 p-6 shadow-[0_18px_60px_rgba(23,43,39,0.08)] lg:p-8">
            <span className="blud-badge">
              <GraduationCap className="h-3.5 w-3.5 text-[#197568]" />
              University Enterprise
            </span>
            <h1 className="mt-6 max-w-5xl text-balance text-[clamp(2.8rem,5vw,5.8rem)] font-semibold leading-[0.98] tracking-tight text-[#10201d]">
              University-owned templates for student resumes.
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-[#526561]">
              Students authenticate with approved university email domains. University admins publish resume templates,
              then students upload their resume and generate a university-formatted version.
            </p>
            <div className="mt-8 grid gap-3 md:grid-cols-3">
              {[
                ["Access", "Verified university email"],
                ["Admin", "Template and student control"],
                ["Student output", "Resume in institution format"],
              ].map(([label, value]) => (
                <div key={label} className="rounded-md border border-[#dfe6dd] bg-[#fbfcf9] p-4">
                  <p className="text-xs text-[#61746f]">{label}</p>
                  <p className="mt-2 text-sm font-semibold text-[#123b35]">{value}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="blud-fade-up blud-delay-1 grid gap-4">
            {[
              [MailCheck, "Domain access", "Allow domains like university.edu and block users outside the subscription."],
              [PenLine, "Admin templates", "University admins define layout, tone, sections, and required evidence."],
              [FileText, "Generated resume", "Students receive editable, export-ready content in the approved template."],
            ].map(([Icon, title, text]) => {
              const StepIcon = Icon as typeof MailCheck
              return (
                <div key={title as string} className="blud-card-motion rounded-md border border-[#dfe6dd] bg-white/90 p-5">
                  <StepIcon className="h-5 w-5 text-[#197568]" />
                  <p className="mt-4 text-base font-semibold text-[#172b27]">{title as string}</p>
                  <p className="mt-2 text-sm leading-6 text-[#61746f]">{text as string}</p>
                </div>
              )
            })}
          </div>
        </section>

        <section className="mt-8 grid gap-5 lg:grid-cols-4">
          {universityWorkflow.map((step, index) => (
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
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#61746f]">Template Preview</p>
              <h2 className="mt-2 text-2xl font-semibold text-[#10201d]">University Admin Console</h2>
            </div>
            <Button asChild className="mt-4 rounded-md bg-[#123b35] text-white hover:bg-[#0d2d28] lg:mt-0">
              <Link href="/enterprise/admin">
                Open Admin Preview
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
          <div className="grid gap-0 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
            <div className="border-b border-[#dfe6dd] p-6 lg:border-b-0 lg:border-r">
              <p className="text-sm font-semibold text-[#172b27]">Approved templates</p>
              <div className="mt-4 space-y-3">
                {["Business School Resume", "Engineering Internship Resume", "Graduate Career Services Resume"].map((template) => (
                  <div key={template} className="rounded-md border border-[#dfe6dd] bg-[#fbfcf9] p-4">
                    <p className="text-sm font-semibold text-[#10231f]">{template}</p>
                    <p className="mt-1 text-xs text-[#61746f]">Active for verified students</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="p-6">
              <p className="text-sm font-semibold text-[#172b27]">Student generation path</p>
              <div className="mt-4 grid gap-3 md:grid-cols-3">
                {["Upload resume", "Apply template", "Review and export"].map((item, index) => (
                  <div key={item} className="rounded-md border border-[#dfe6dd] bg-[#fbfcf9] p-4">
                    <span className="text-xs text-[#8a9a95]">0{index + 1}</span>
                    <p className="mt-2 text-sm font-semibold text-[#123b35]">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}

