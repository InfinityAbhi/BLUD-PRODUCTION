import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft, Building2, ClipboardCheck, FileCheck2, Landmark, ShieldCheck } from "lucide-react"

import { adminCapabilities } from "@/lib/enterprise"

export const metadata: Metadata = {
  title: "Enterprise Admin Preview - Blud AI",
  description: "Preview of the BLUD enterprise admin command center for organizations, templates, and exams.",
}

export default function EnterpriseAdminPage() {
  return (
    <main className="blud-page blud-soft-bg blud-grid-bg min-h-screen">
      <div className="blud-wide-shell py-8 lg:py-12">
        <Link href="/enterprise" className="inline-flex items-center gap-2 text-sm font-medium text-[#526561] hover:text-[#123b35]">
          <ArrowLeft className="h-4 w-4" />
          Back to Enterprise
        </Link>

        <section className="mt-8 rounded-md border border-[#dfe6dd] bg-white/90 p-6 shadow-[0_18px_60px_rgba(23,43,39,0.08)] lg:p-8">
          <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_minmax(420px,0.48fr)] xl:items-end">
            <div>
              <span className="blud-badge">
                <ShieldCheck className="h-3.5 w-3.5 text-[#197568]" />
                Super Admin Workspace
              </span>
              <h1 className="mt-6 max-w-5xl text-balance text-[clamp(2.8rem,5vw,5.8rem)] font-semibold leading-[0.98] tracking-tight text-[#10201d]">
                Control tenants, templates, exams, and subscriptions.
              </h1>
              <p className="mt-6 max-w-3xl text-lg leading-8 text-[#526561]">
                This preview defines the administrative surface for platform owners, managing admins, university admins,
                and company admins before we connect live data screens.
              </p>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {[
                ["12", "Tenants"],
                ["38", "Templates"],
                ["91", "Exam Attempts"],
              ].map(([value, label]) => (
                <div key={label} className="rounded-md border border-[#dfe6dd] bg-[#fbfcf9] p-4 text-center">
                  <p className="text-2xl font-semibold text-[#123b35]">{value}</p>
                  <p className="mt-1 text-xs text-[#61746f]">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mt-8 grid gap-5 lg:grid-cols-3">
          {adminCapabilities.map(({ title, description, icon: Icon }) => (
            <div key={title} className="blud-card-motion rounded-md border border-[#dfe6dd] bg-white/85 p-5">
              <Icon className="h-5 w-5 text-[#197568]" />
              <h2 className="mt-5 text-base font-semibold text-[#10231f]">{title}</h2>
              <p className="mt-3 text-sm leading-6 text-[#61746f]">{description}</p>
            </div>
          ))}
        </section>

        <section className="mt-8 grid gap-5 xl:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)]">
          <div className="rounded-md border border-[#dfe6dd] bg-white/90 p-6 shadow-[0_18px_60px_rgba(23,43,39,0.08)]">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#61746f]">Organizations</p>
            <div className="mt-5 space-y-3">
              {[
                ["University", "Northeastern Career Services", "active"],
                ["University", "Boston Graduate School", "draft"],
                ["Company", "Federato Hiring Portal", "active"],
                ["Company", "AI Product Lab", "paused"],
              ].map(([kind, name, status]) => (
                <div key={name} className="grid gap-3 rounded-md border border-[#dfe6dd] bg-[#fbfcf9] p-4 sm:grid-cols-[auto_minmax(0,1fr)_auto] sm:items-center">
                  <div className="flex h-9 w-9 items-center justify-center rounded-md bg-[#e7f2ed] text-[#197568]">
                    {kind === "University" ? <Landmark className="h-4 w-4" /> : <Building2 className="h-4 w-4" />}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#10231f]">{name}</p>
                    <p className="text-xs text-[#61746f]">{kind}</p>
                  </div>
                  <span className="w-fit rounded-full border border-[#cfd9d3] bg-white px-3 py-1 text-xs font-medium capitalize text-[#35504b]">
                    {status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-md border border-[#dfe6dd] bg-white/90 p-6 shadow-[0_18px_60px_rgba(23,43,39,0.08)]">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#61746f]">Enterprise Objects</p>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {[
                [FileCheck2, "Resume Template", "Engineering Internship Resume", "University admin owned"],
                [FileCheck2, "Resume Template", "MBA Consulting Resume", "University admin owned"],
                [ClipboardCheck, "Proctored Exam", "Forward Deployed ML Exam", "Company admin owned"],
                [ClipboardCheck, "Proctored Exam", "Product Analytics Case", "Company admin owned"],
              ].map(([Icon, type, title, owner]) => {
                const ObjectIcon = Icon as typeof FileCheck2
                return (
                  <div key={title as string} className="rounded-md border border-[#dfe6dd] bg-[#fbfcf9] p-4">
                    <ObjectIcon className="h-4 w-4 text-[#197568]" />
                    <p className="mt-4 text-xs text-[#61746f]">{type as string}</p>
                    <p className="mt-1 text-sm font-semibold text-[#10231f]">{title as string}</p>
                    <p className="mt-2 text-xs text-[#61746f]">{owner as string}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}

