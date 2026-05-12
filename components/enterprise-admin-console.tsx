"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { ArrowLeft, Building2, ClipboardCheck, FileCheck2, Landmark, Loader2, ShieldAlert, ShieldCheck } from "lucide-react"

import { Button } from "@/components/ui/button"
import { supabase } from "@/lib/supabase-client"

type AdminConsoleData = {
  metrics: Array<{ label: string; value: string }>
  organizations: Array<{ kind: "University" | "Company"; name: string; status: string }>
  objects: Array<{ type: string; title: string; owner: string }>
  capabilities: Array<{ title: string; description: string }>
}

type AccessState =
  | { status: "loading"; message: string }
  | { status: "denied"; message: string }
  | { status: "allowed"; email: string; data: AdminConsoleData }

export function EnterpriseAdminConsole() {
  const [access, setAccess] = useState<AccessState>({
    status: "loading",
    message: "Checking admin access.",
  })

  useEffect(() => {
    let active = true

    async function checkAccess() {
      if (!supabase) {
        setAccess({ status: "denied", message: "Supabase is not configured for this environment." })
        return
      }

      const {
        data: { session },
      } = await supabase.auth.getSession()

      if (!session?.access_token) {
        setAccess({ status: "denied", message: "Sign in with an approved BLUD admin email to view this area." })
        return
      }

      const response = await fetch("/api/enterprise/admin-access", {
        headers: {
          Authorization: `Bearer ${session.access_token}`,
        },
      })

      const payload = await response.json().catch(() => null)

      if (!active) return

      if (!response.ok || !payload?.allowed) {
        setAccess({
          status: "denied",
          message: payload?.reason || "This account does not have super admin access.",
        })
        return
      }

      setAccess({
        status: "allowed",
        email: payload.userEmail,
        data: payload.console,
      })
    }

    checkAccess().catch(() => {
      if (active) setAccess({ status: "denied", message: "Unable to verify admin access right now." })
    })

    return () => {
      active = false
    }
  }, [])

  if (access.status !== "allowed") {
    return (
      <main className="blud-page blud-soft-bg blud-grid-bg flex min-h-screen items-center justify-center px-4 py-10">
        <div className="w-full max-w-xl rounded-md border border-[#dfe6dd] bg-white/92 p-6 text-center shadow-[0_18px_60px_rgba(23,43,39,0.08)]">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-md bg-[#e7f2ed] text-[#197568]">
            {access.status === "loading" ? <Loader2 className="h-6 w-6 animate-spin" /> : <ShieldAlert className="h-6 w-6" />}
          </div>
          <h1 className="mt-6 text-2xl font-semibold tracking-tight text-[#10201d]">
            {access.status === "loading" ? "Checking Admin Access" : "Admin Access Required"}
          </h1>
          <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-[#61746f]">{access.message}</p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <Button asChild className="blud-action">
              <Link href="/auth/login">Sign In</Link>
            </Button>
            <Button asChild variant="outline" className="blud-muted-action">
              <Link href="/enterprise">Back to Enterprise</Link>
            </Button>
          </div>
        </div>
      </main>
    )
  }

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
                Signed in as {access.email}. This area is restricted to approved BLUD operator emails.
              </p>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {access.data.metrics.map(({ value, label }) => (
                <div key={label} className="rounded-md border border-[#dfe6dd] bg-[#fbfcf9] p-4 text-center">
                  <p className="text-2xl font-semibold text-[#123b35]">{value}</p>
                  <p className="mt-1 text-xs text-[#61746f]">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mt-8 grid gap-5 lg:grid-cols-3">
          {access.data.capabilities.map(({ title, description }, index) => {
            const icons = [Landmark, FileCheck2, ClipboardCheck]
            const Icon = icons[index] || ShieldCheck
            return (
              <div key={title} className="blud-card-motion rounded-md border border-[#dfe6dd] bg-white/85 p-5">
                <Icon className="h-5 w-5 text-[#197568]" />
                <h2 className="mt-5 text-base font-semibold text-[#10231f]">{title}</h2>
                <p className="mt-3 text-sm leading-6 text-[#61746f]">{description}</p>
              </div>
            )
          })}
        </section>

        <section className="mt-8 grid gap-5 xl:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)]">
          <div className="rounded-md border border-[#dfe6dd] bg-white/90 p-6 shadow-[0_18px_60px_rgba(23,43,39,0.08)]">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#61746f]">Organizations</p>
            <div className="mt-5 space-y-3">
              {access.data.organizations.map(({ kind, name, status }) => (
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
              {access.data.objects.map(({ type, title, owner }) => {
                const ObjectIcon = type === "Resume Template" ? FileCheck2 : ClipboardCheck
                return (
                  <div key={title} className="rounded-md border border-[#dfe6dd] bg-[#fbfcf9] p-4">
                    <ObjectIcon className="h-4 w-4 text-[#197568]" />
                    <p className="mt-4 text-xs text-[#61746f]">{type}</p>
                    <p className="mt-1 text-sm font-semibold text-[#10231f]">{title}</p>
                    <p className="mt-2 text-xs text-[#61746f]">{owner}</p>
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

