"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { AlertCircle, CheckCircle, XCircle, Loader2 } from "lucide-react"

export default function SimpleDashboard() {
  const [tests, setTests] = useState({
    environment: { status: "pending", message: "" },
    supabaseConfig: { status: "pending", message: "" },
    supabaseConnection: { status: "pending", message: "" },
    authentication: { status: "pending", message: "" },
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    runDiagnostics()
  }, [])

  const runDiagnostics = async () => {
    setLoading(true)

    // Test 1: Environment Check
    setTests((prev) => ({
      ...prev,
      environment: { status: "running", message: "Checking environment..." },
    }))

    try {
      const envTest = {
        status: "success" as const,
        message: `Browser: ${typeof window !== "undefined" ? "✅" : "❌"}, Node: ${typeof process !== "undefined" ? "✅" : "❌"}`,
      }
      setTests((prev) => ({ ...prev, environment: envTest }))
    } catch (err) {
      setTests((prev) => ({
        ...prev,
        environment: { status: "error", message: `Environment error: ${err.message}` },
      }))
    }

    // Test 2: Supabase Config
    setTests((prev) => ({
      ...prev,
      supabaseConfig: { status: "running", message: "Checking Supabase configuration..." },
    }))

    try {
      const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
      const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

      const configTest = {
        status: supabaseUrl && supabaseKey ? ("success" as const) : ("error" as const),
        message: `URL: ${supabaseUrl ? "✅ Set" : "❌ Missing"}, Key: ${supabaseKey ? "✅ Set" : "❌ Missing"}`,
      }
      setTests((prev) => ({ ...prev, supabaseConfig: configTest }))
    } catch (err) {
      setTests((prev) => ({
        ...prev,
        supabaseConfig: { status: "error", message: `Config error: ${err.message}` },
      }))
    }

    // Test 3: Supabase Connection
    setTests((prev) => ({
      ...prev,
      supabaseConnection: { status: "running", message: "Testing Supabase connection..." },
    }))

    try {
      const { createClient } = await import("@supabase/supabase-js")
      const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
      const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

      if (!supabaseUrl || !supabaseKey) {
        throw new Error("Missing Supabase credentials")
      }

      const supabase = createClient(supabaseUrl, supabaseKey, {
        auth: { autoRefreshToken: false, persistSession: false },
      })

      // Test basic connection with a simple query
      const { data, error } = await Promise.race([
        supabase.from("profiles").select("count", { count: "exact", head: true }),
        new Promise((_, reject) => setTimeout(() => reject(new Error("Connection timeout")), 3000)),
      ])

      if (error && error.code !== "PGRST116") {
        // PGRST116 is "not found" which is OK
        throw error
      }

      setTests((prev) => ({
        ...prev,
        supabaseConnection: { status: "success", message: "✅ Connection successful" },
      }))
    } catch (err) {
      setTests((prev) => ({
        ...prev,
        supabaseConnection: { status: "error", message: `Connection failed: ${err.message}` },
      }))
    }

    // Test 4: Authentication
    setTests((prev) => ({
      ...prev,
      authentication: { status: "running", message: "Checking authentication..." },
    }))

    try {
      const { createClient } = await import("@supabase/supabase-js")
      const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
      const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

      const supabase = createClient(supabaseUrl, supabaseKey)

      const { data, error } = await Promise.race([
        supabase.auth.getSession(),
        new Promise((_, reject) => setTimeout(() => reject(new Error("Auth timeout")), 3000)),
      ])

      if (error) {
        throw error
      }

      const authTest = {
        status: data.session ? ("success" as const) : ("warning" as const),
        message: data.session
          ? `✅ Authenticated as ${data.session.user.email}`
          : "⚠️ No active session (not signed in)",
      }
      setTests((prev) => ({ ...prev, authentication: authTest }))
    } catch (err) {
      setTests((prev) => ({
        ...prev,
        authentication: { status: "error", message: `Auth error: ${err.message}` },
      }))
    }

    setLoading(false)
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "success":
        return <CheckCircle className="w-5 h-5 text-[#197568]" />
      case "error":
        return <XCircle className="w-5 h-5 text-[#9a3f32]" />
      case "warning":
        return <AlertCircle className="w-5 h-5 text-[#a66a1f]" />
      case "running":
        return <Loader2 className="w-5 h-5 text-[#315f72] animate-spin" />
      default:
        return <div className="w-5 h-5 bg-[#9aa7a2] rounded-full" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "success":
        return "text-[#197568]"
      case "error":
        return "text-[#9a3f32]"
      case "warning":
        return "text-[#a66a1f]"
      case "running":
        return "text-[#315f72]"
      default:
        return "text-[#7b8985]"
    }
  }

  return (
    <div className="blud-page blud-soft-bg blud-grid-bg p-8">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <img src="/blud-logo.png" alt="Blud AI" className="w-16 h-16 mx-auto mb-4" />
          <h1 className="text-2xl font-semibold text-[#10231f] mb-2">Dashboard Diagnostics</h1>
          <p className="text-[#6c7a76]">Let's figure out what's causing the connection issues</p>
        </div>

        <div className="blud-panel p-6 space-y-4">
          {Object.entries(tests).map(([key, test]) => (
            <div key={key} className="flex items-start gap-4 rounded-lg border border-[#dfe6dd] bg-white/70 p-4">
              <div className="flex-shrink-0 mt-0.5">{getStatusIcon(test.status)}</div>
              <div className="flex-1">
                <h3 className="font-medium text-[#10231f] capitalize mb-1">{key.replace(/([A-Z])/g, " $1").trim()}</h3>
                <p className={`text-sm ${getStatusColor(test.status)}`}>{test.message}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 flex gap-4">
          <Button onClick={runDiagnostics} disabled={loading} className="flex-1 blud-action">
            {loading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : "Run Tests Again"}
          </Button>
          <Button
            onClick={() => (window.location.href = "/auth/login")}
            variant="outline"
            className="flex-1 blud-muted-action"
          >
            Back to Login
          </Button>
        </div>

        <div className="blud-panel mt-8 p-6">
          <h3 className="font-medium text-[#10231f] mb-4">Quick Fixes to Try:</h3>
          <div className="space-y-2 text-sm text-[#526561]">
            <div>
              1. <strong>Clear browser data:</strong> Cookies, cache, and localStorage
            </div>
            <div>
              2. <strong>Check environment variables:</strong> Make sure .env.local has correct Supabase URLs
            </div>
            <div>
              3. <strong>Restart dev server:</strong> Stop and run{" "}
              <code className="rounded bg-[#e8efea] px-1 text-[#10231f]">npm run dev</code> again
            </div>
            <div>
              4. <strong>Check Supabase project:</strong> Make sure it's not paused in your dashboard
            </div>
            <div>
              5. <strong>Try incognito mode:</strong> Rules out browser extension issues
            </div>
          </div>
        </div>

        <div className="mt-4 rounded-lg border border-[#dfe6dd] bg-white/70 p-4 text-xs text-[#6c7a76]">
          <div className="grid grid-cols-2 gap-2">
            <div>URL: {typeof window !== "undefined" ? window.location.href : "Server"}</div>
            <div>User Agent: {typeof window !== "undefined" ? navigator.userAgent.slice(0, 50) + "..." : "Server"}</div>
            <div>Timestamp: {new Date().toISOString()}</div>
            <div>Node Env: {process.env.NODE_ENV}</div>
          </div>
        </div>
      </div>
    </div>
  )
}
