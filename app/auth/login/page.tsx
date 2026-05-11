"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Loader2, ArrowLeft, ShieldCheck, Sparkles } from "lucide-react"
import Link from "next/link"

function GoogleMark() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  )
}

export default function LoginPage() {
  const [loading, setLoading] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const handleGoogleLogin = async () => {
    setLoading(true)
    try {
      const { createAuthClient } = await import("@/lib/supabase-auth-fix")
      const supabase = createAuthClient()

      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: `${window.location.origin}/auth/callback`,
          queryParams: {
            access_type: "offline",
            prompt: "consent",
          },
        },
      })

      if (error) console.error("Login error:", error)
    } catch (error) {
      console.error("Login error:", error)
    } finally {
      setLoading(false)
    }
  }

  if (!mounted) {
    return (
      <div className="blud-page flex items-center justify-center">
        <Loader2 className="h-7 w-7 animate-spin text-[#123b35]" />
      </div>
    )
  }

  return (
    <main className="blud-page blud-soft-bg blud-grid-bg flex min-h-screen items-center justify-center px-4 py-10">
      <div className="w-full max-w-6xl">
        <Link
          href="/"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-[#526561] transition-colors hover:text-[#123b35]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to home
        </Link>

        <div className="grid overflow-hidden rounded-lg border border-[#dfe6dd] bg-white shadow-[0_24px_90px_rgba(23,43,39,0.1)] lg:grid-cols-[1.05fr_0.95fr]">
          <section className="flex min-h-[620px] flex-col justify-between bg-[#071311] p-8 text-white sm:p-10">
            <div className="flex items-center gap-3">
              <img src="/blud-logo.png" alt="Blud AI" className="h-10 w-10 rounded-md object-contain" />
              <span className="text-sm font-semibold tracking-wide">Blud AI</span>
            </div>

            <div className="max-w-lg">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs text-[#cde8df]">
                <Sparkles className="h-3.5 w-3.5" />
                Career planning workspace
              </span>
              <h1 className="mt-6 text-balance text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
                Come back to a roadmap built around your next role.
              </h1>
              <p className="mt-5 text-base leading-7 text-[#b7c9c3]">
                Sign in to manage job-specific roadmaps, resume-aware learning plans, curated resources, and portfolio
                project milestones.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              {[
                ["7", "phase plans"],
                ["Resume", "optional context"],
                ["Verified", "resources"],
              ].map(([value, label]) => (
                <div key={label} className="rounded-md border border-white/10 bg-white/[0.06] p-4">
                  <p className="text-xl font-semibold">{value}</p>
                  <p className="mt-1 text-xs text-[#b7c9c3]">{label}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="flex items-center justify-center p-6 sm:p-10">
            <div className="w-full max-w-md">
              <div className="mb-8">
                <p className="text-sm font-medium uppercase tracking-[0.22em] text-[#6a7b76]">Sign in</p>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#14201f]">Access your workspace</h2>
                <p className="mt-3 text-sm leading-6 text-[#61746f]">Continue with Google to open your roadmaps.</p>
              </div>

              <Button
                onClick={handleGoogleLogin}
                disabled={loading}
                className="h-12 w-full rounded-md border border-[#dfe6dd] bg-white text-[#1d2f2b] shadow-sm hover:bg-[#f7f8f4]"
                size="lg"
              >
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <GoogleMark />}
                Continue with Google
              </Button>

              <div className="mt-6 rounded-md border border-[#dfe6dd] bg-[#f7f8f4] p-4">
                <div className="flex gap-3">
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#197568]" />
                  <p className="text-sm leading-6 text-[#526561]">
                    Your account is authenticated by Google and your roadmap data stays connected to your Supabase
                    workspace.
                  </p>
                </div>
              </div>

              <p className="mt-8 text-center text-sm text-[#61746f]">
                Need an account?{" "}
                <Link href="/auth/signup" className="font-medium text-[#123b35] hover:underline">
                  Create one
                </Link>
              </p>
            </div>
          </section>
        </div>
      </div>
    </main>
  )
}
