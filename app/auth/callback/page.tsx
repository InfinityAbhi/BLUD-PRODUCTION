"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Loader2, AlertCircle } from "lucide-react"

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

export default function AuthCallbackPage() {
  const router = useRouter()
  const [error, setError] = useState<string | null>(null)
  const [status, setStatus] = useState("Processing authentication...")

  useEffect(() => {
    handleAuthCallback()
  }, [])

  const handleAuthCallback = async () => {
    try {
      console.log("🔄 Processing auth callback...")
      console.log("Current URL:", window.location.href)

      setStatus("Verifying authentication...")

      // Get both URL search params and hash (for different OAuth flows)
      const searchParams = new URLSearchParams(window.location.search)
      const hashParams = new URLSearchParams(window.location.hash.substring(1))

      const code = searchParams.get("code") || hashParams.get("code")
      const access_token = searchParams.get("access_token") || hashParams.get("access_token")
      const error_param = searchParams.get("error") || hashParams.get("error")
      const error_description = searchParams.get("error_description") || hashParams.get("error_description")
      console.log("Auth params:", {
        code: code ? "Present" : "Missing",
        access_token: access_token ? "Present" : "Missing",
        error: error_param,
        error_description,
        searchParams: window.location.search,
        hash: window.location.hash,
      })

      if (error_param) {
        throw new Error(`OAuth error: ${error_param} - ${error_description || "Unknown error"}`)
      }

      // Use the auth client with proper PKCE settings
      const { createAuthClient } = await import("@/lib/supabase-auth-fix")
      const supabase = createAuthClient()

      let sessionResult: any

      if (code) {
        setStatus("Exchanging authorization code...")
        console.log("🔑 Exchanging code for session...")

        sessionResult = await Promise.race([
          supabase.auth.exchangeCodeForSession(code),
          new Promise((_, reject) =>
            setTimeout(() => reject(new Error("Code exchange timeout")), 10000)
          ),
        ])

        if (sessionResult.error) {
          throw new Error(`Code exchange failed: ${sessionResult.error.message}`)
        }
      } else if (access_token) {
        setStatus("Processing access token...")
        console.log("🎫 Processing implicit flow token...")

        const refresh_token = searchParams.get("refresh_token") || hashParams.get("refresh_token")
        if (!refresh_token) throw new Error("Missing refresh token in callback URL")
        sessionResult = await supabase.auth.setSession({ access_token, refresh_token })
      } else {
        throw new Error("No authorization code or access token found in callback URL")
      }

      if (sessionResult.error) {
        console.error("❌ Session creation error:", sessionResult.error)
        throw new Error(`Failed to create session: ${sessionResult.error.message}`)
      }

      let session = sessionResult.data.session

      if (!session?.user) {
        for (let attempt = 0; attempt < 8; attempt += 1) {
          await wait(250)
          const { data } = await supabase.auth.getSession()
          if (data.session?.user) {
            session = data.session
            break
          }
        }
      }

      if (!session?.user) {
        throw new Error("No session created after authentication")
      }

      const user = session.user
      setStatus("Creating user profile...")

      console.log("👤 User authenticated:", user.email)

      // Create/update user profile with better error handling
      try {
        const { error: profileError } = await supabase.from("profiles").upsert({
          id: user.id,
          email: user.email!,
          full_name: user.user_metadata?.full_name || user.user_metadata?.name || user.email?.split("@")[0],
          avatar_url: user.user_metadata?.avatar_url || user.user_metadata?.picture,
          updated_at: new Date().toISOString(),
        })

        if (profileError) {
          console.warn("⚠️ Profile creation warning:", profileError)
          // Don't block login for profile errors
        }
      } catch (profileErr) {
        console.warn("⚠️ Profile creation failed:", profileErr)
        // Continue with login even if profile creation fails
      }

      setStatus("Redirecting to dashboard...")
      console.log("🎉 Authentication complete, redirecting...")

      setTimeout(() => {
        router.replace("/dashboard")
      }, 500)
    } catch (err) {
      console.error("💥 Auth callback error:", err)
      setError(err.message || "Authentication failed")

      // Redirect to login with error after delay
      setTimeout(() => {
        window.location.href = `/auth/login?error=${encodeURIComponent(err.message)}`
      }, 3000)
    }
  }

  if (error) {
    return (
      <div className="blud-page blud-soft-bg blud-grid-bg flex items-center justify-center px-6">
        <div className="blud-panel mx-auto max-w-md p-8 text-center">
          <AlertCircle className="w-14 h-14 text-[#9a3f32] mx-auto mb-4" />
          <div className="text-[#9a3f32] mb-4 font-medium">Authentication Error</div>
          <p className="text-[#334844] mb-4 text-sm">{error}</p>
          <p className="text-[#7b8985] text-xs">Redirecting to login page...</p>

          {/* Debug info for PKCE errors */}
          {error.includes("code verifier") && (
            <div className="mt-4 p-3 bg-[#fff5e5] border border-[#ebd6b3] rounded text-xs text-left">
              <p className="text-[#8f5a1e] font-medium mb-1">PKCE Flow Issue:</p>
              <p className="text-[#795f39]">
                This usually means OAuth redirect URLs need updating in Google Cloud Console.
              </p>
            </div>
          )}
        </div>
      </div>
    )
  }

  return (
    <div className="blud-page blud-soft-bg blud-grid-bg flex items-center justify-center px-6">
      <div className="blud-panel w-full max-w-sm p-8 text-center">
        <img src="/blud-logo.png" alt="Blud AI" className="w-16 h-16 mx-auto mb-4 animate-pulse" />
        <Loader2 className="w-8 h-8 animate-spin text-[#197568] mx-auto mb-4" />
        <p className="text-[#10231f] font-medium">{status}</p>
        <p className="text-[#6c7a76] text-sm mt-2">Please wait while we complete your sign in</p>
      </div>
    </div>
  )
}
