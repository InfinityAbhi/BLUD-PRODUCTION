"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { AlertCircle, ArrowLeft, Chrome, Loader2, Sparkles } from "lucide-react"
import { signInWithGoogle } from "@/lib/auth"
import { useRouter } from "next/navigation"
import Link from "next/link"

export default function SignUpPage() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search)
    const errorParam = urlParams.get("error")
    if (errorParam) setError(decodeURIComponent(errorParam))

    const checkAuth = async () => {
      try {
        const { supabase } = await import("@/lib/supabase-client")
        if (!supabase) return
        const {
          data: { session },
        } = await supabase.auth.getSession()

        if (session?.user) router.push("/dashboard")
      } catch (err) {
        console.warn("Auth check failed:", err)
      }
    }

    checkAuth()
  }, [router])

  const handleGoogleSignUp = async () => {
    try {
      setLoading(true)
      setError(null)
      await signInWithGoogle()
    } catch (err) {
      console.error("Sign up error:", err)
      setError(err instanceof Error ? err.message : "Failed to sign up with Google")
      setLoading(false)
    }
  }

  return (
    <main className="blud-page blud-soft-bg blud-grid-bg flex min-h-screen items-center justify-center px-4 py-10">
      <div className="w-full max-w-5xl">
        <Link
          href="/"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-[#526561] transition-colors hover:text-[#123b35]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to home
        </Link>

        <div className="grid overflow-hidden rounded-lg border border-[#dfe6dd] bg-white shadow-[0_24px_90px_rgba(23,43,39,0.1)] md:grid-cols-[0.9fr_1.1fr]">
          <section className="bg-[#f7f8f4] p-8 sm:p-10">
            <div className="flex items-center gap-3">
              <img src="/blud-logo.png" alt="Blud AI" className="h-10 w-10 rounded-md object-contain" />
              <span className="text-sm font-semibold text-[#172b27]">Blud AI</span>
            </div>
            <div className="mt-16 max-w-sm">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#cfd9d3] bg-white px-3 py-1 text-xs text-[#35504b]">
                <Sparkles className="h-3.5 w-3.5 text-[#197568]" />
                Start with one target job
              </span>
              <h1 className="mt-6 text-4xl font-semibold tracking-tight text-[#14201f]">Build proof, not just a plan.</h1>
              <p className="mt-4 text-sm leading-6 text-[#61746f]">
                Create a workspace that turns roles into clear phases, source-backed resources, and projects worth
                showing in interviews.
              </p>
            </div>
          </section>

          <section className="p-6 sm:p-10">
            <div className="mx-auto max-w-md">
              <p className="text-sm font-medium uppercase tracking-[0.22em] text-[#6a7b76]">Create account</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#14201f]">Join Blud AI</h2>
              <p className="mt-3 text-sm leading-6 text-[#61746f]">Use Google to create your account and start saving roadmaps.</p>

              {error && (
                <div className="mt-6 rounded-md border border-red-200 bg-red-50 p-3">
                  <div className="flex items-center gap-2 text-red-700">
                    <AlertCircle className="h-4 w-4" />
                    <span className="text-sm">{error}</span>
                  </div>
                </div>
              )}

              <Button
                onClick={handleGoogleSignUp}
                disabled={loading}
                className="mt-6 h-12 w-full rounded-md bg-[#123b35] text-white shadow-[0_12px_28px_rgba(18,59,53,0.22)] hover:bg-[#0d2d28]"
              >
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Chrome className="h-4 w-4" />}
                {loading ? "Creating account..." : "Sign up with Google"}
              </Button>

              <p className="mt-8 text-center text-sm text-[#61746f]">
                Already have an account?{" "}
                <Link href="/auth/login" className="font-medium text-[#123b35] hover:underline">
                  Sign in
                </Link>
              </p>
            </div>
          </section>
        </div>
      </div>
    </main>
  )
}
