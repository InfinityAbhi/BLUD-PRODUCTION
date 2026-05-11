"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Loader2, Plus, Calendar, Building, User, MessageSquare, AlertCircle, RefreshCw, ArrowUpRight, Gauge } from "lucide-react"
import CreateRoadmapForm from "@/components/create-roadmap-form"
import { RoadmapViewer } from "@/components/roadmap-viewer"
import { getSessionWithFallbacks, getSupabaseClient } from "@/lib/supabase-session-fix"
import Link from "next/link"
import { useRouter } from "next/navigation"

interface Roadmap {
  id: string
  title: string
  company: string
  role: string
  roadmap_data: any
  created_at: string
  updated_at: string
}

export default function Dashboard() {
  const [user, setUser] = useState<any>(null)
  const [roadmaps, setRoadmaps] = useState<Roadmap[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [selectedRoadmap, setSelectedRoadmap] = useState<Roadmap | null>(null)
  const [debugInfo, setDebugInfo] = useState<string[]>([])
  const router = useRouter()

  const addDebugLog = (message: string) => {
    const timestamp = new Date().toISOString()
    const logEntry = `[${timestamp}] ${message}`
    console.log(logEntry)
    setDebugInfo((prev) => [...prev, logEntry])
  }

  const initializeDashboard = async () => {
    try {
      setLoading(true)
      setError(null)
      addDebugLog("🚀 Starting dashboard initialization...")

      // Get session with enhanced fallbacks
      addDebugLog("🔍 Checking user session...")
      const { session, error: sessionError } = await getSessionWithFallbacks()

      if (sessionError) {
        addDebugLog(`❌ Session error: ${sessionError.message}`)
        throw new Error(`Authentication failed: ${sessionError.message}`)
      }

      if (!session?.user) {
        addDebugLog("No user session found; redirecting to login.")
        router.replace("/auth/login")
        return
      }

      addDebugLog(`✅ User authenticated: ${session.user.email}`)
      setUser(session.user)

      // Load roadmaps
      await loadRoadmaps(session.user.id)

      addDebugLog("🎉 Dashboard initialization complete!")
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Failed to initialize dashboard"
      addDebugLog(`💥 Dashboard initialization failed: ${errorMessage}`)
      setError(errorMessage)
    } finally {
      setLoading(false)
    }
  }

  const loadRoadmaps = async (userId: string) => {
    try {
      addDebugLog("📋 Loading user roadmaps...")

      const supabase = getSupabaseClient()
      const { data, error } = await supabase
        .from("roadmaps")
        .select("*")
        .eq("user_id", userId)
        .order("created_at", { ascending: false })

      if (error) {
        addDebugLog(`⚠️ Roadmaps load error: ${error.message}`)
        console.warn("Failed to load roadmaps:", error)
        setRoadmaps([])
        return
      }

      addDebugLog(`✅ Loaded ${data?.length || 0} roadmaps`)
      setRoadmaps(data || [])
    } catch (err) {
      addDebugLog(`💥 Roadmaps load failed: ${err instanceof Error ? err.message : "Unknown error"}`)
      console.error("Failed to load roadmaps:", err)
      setRoadmaps([])
    }
  }

  useEffect(() => {
    initializeDashboard()
  }, [])

  const handleRoadmapCreated = (newRoadmap: Roadmap) => {
    addDebugLog(`✅ New roadmap created: ${newRoadmap.id}`)
    setRoadmaps((prev) => [newRoadmap, ...prev])
    setShowCreateForm(false)
  }

  const handleRetry = () => {
    addDebugLog("🔄 Manual retry triggered")
    initializeDashboard()
  }

  const handleSignOut = async () => {
    try {
      addDebugLog("🚪 Signing out...")
      const supabase = getSupabaseClient()
      await supabase.auth.signOut()

      // Clear storage
      localStorage.clear()
      sessionStorage.clear()

      addDebugLog("✅ Sign out successful")
      router.push("/auth/login")
    } catch (err) {
      addDebugLog(`❌ Sign out failed: ${err instanceof Error ? err.message : "Unknown error"}`)
      console.error("Sign out error:", err)
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    })
  }

  // Loading state
  if (loading) {
    return (
      <div className="blud-page blud-soft-bg flex items-center justify-center p-4">
        <Card className="w-full max-w-md border-[#dfe6dd] bg-white/90 shadow-[0_24px_90px_rgba(23,43,39,0.1)]">
          <CardContent className="p-8 text-center">
            <Loader2 className="w-10 h-10 animate-spin text-[#197568] mx-auto mb-5" />
            <h3 className="text-xl font-semibold text-[#14201f] mb-2">Loading Dashboard</h3>
            <p className="text-[#61746f] mb-4">Checking authentication and loading your data.</p>

            {debugInfo.length > 0 && (
              <div className="rounded-md border border-[#dfe6dd] bg-[#f7f8f4] p-3 max-h-32 overflow-y-auto">
                <div className="space-y-1">
                  {debugInfo.slice(-3).map((log, index) => (
                    <div key={index} className="text-xs font-mono text-[#61746f] text-left">
                      {log}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    )
  }

  // Error state
  if (error) {
    return (
      <div className="blud-page blud-soft-bg flex items-center justify-center p-4">
        <Card className="w-full max-w-md border-[#dfe6dd] bg-white/90 shadow-[0_24px_90px_rgba(23,43,39,0.1)]">
          <CardContent className="p-8 text-center">
            <AlertCircle className="w-10 h-10 text-red-500 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-[#14201f] mb-2">Dashboard Error</h3>
            <p className="text-red-700 mb-6">{error}</p>

            <div className="space-y-3">
              <Button onClick={handleRetry} className="w-full blud-action">
                <RefreshCw className="w-4 h-4 mr-2" />
                Try Again
              </Button>

              <Link href="/auth/login">
                <Button
                  variant="outline"
                  className="w-full border-[#cfd9d3] bg-white text-[#223532] hover:bg-[#f7f8f4]"
                >
                  Back to Login
                </Button>
              </Link>
            </div>

            {debugInfo.length > 0 && (
              <details className="mt-6">
                <summary className="text-[#61746f] cursor-pointer text-sm">Debug Logs</summary>
                <div className="rounded-md border border-[#dfe6dd] bg-[#f7f8f4] p-3 mt-2 max-h-40 overflow-y-auto">
                  <div className="space-y-1">
                    {debugInfo.map((log, index) => (
                      <div key={index} className="text-xs font-mono text-[#61746f] text-left break-all">
                        {log}
                      </div>
                    ))}
                  </div>
                </div>
              </details>
            )}
          </CardContent>
        </Card>
      </div>
    )
  }

  // No user state (shouldn't happen after loading, but just in case)
  if (!user) {
    return (
      <div className="blud-page blud-soft-bg flex items-center justify-center p-4">
        <Card className="w-full max-w-md border-[#dfe6dd] bg-white/90 shadow-[0_24px_90px_rgba(23,43,39,0.1)]">
          <CardHeader className="text-center">
            <CardTitle className="text-[#14201f]">Authentication Required</CardTitle>
            <CardDescription className="text-[#61746f]">Please sign in to access your dashboard</CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/auth/login">
              <Button className="w-full blud-action">
                Sign In
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    )
  }

  // Show roadmap viewer if selected
  if (selectedRoadmap) {
    return <RoadmapViewer roadmap={selectedRoadmap} onBack={() => setSelectedRoadmap(null)} />
  }

  // Main dashboard
  return (
    <div className="blud-page blud-soft-bg blud-grid-bg">
      <div className="border-b border-[#dfe6dd]/90 bg-[#f9fbf7]/80 backdrop-blur-xl">
        <div className="blud-shell flex min-h-16 flex-col gap-4 py-4 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <img src="/blud-logo.png" alt="Blud AI" className="h-10 w-10 rounded-md object-contain" />
            <div>
              <p className="text-sm font-semibold text-[#14201f]">Blud AI</p>
              <p className="text-xs text-[#61746f]">Career roadmap workspace</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/ats-score">
              <Button variant="outline" className="border-[#cfd9d3] bg-white/70 text-[#223532] hover:bg-white">
                <Gauge className="w-4 h-4" />
                ATS Score
              </Button>
            </Link>
            <Link href="/chat">
              <Button variant="outline" className="border-[#cfd9d3] bg-white/70 text-[#223532] hover:bg-white">
                <MessageSquare className="w-4 h-4" />
                AI Chat
              </Button>
            </Link>
            <Button onClick={() => setShowCreateForm(true)} className="blud-action">
              <Plus className="w-4 h-4" />
              Create Roadmap
            </Button>
            <Button
              onClick={handleSignOut}
              variant="outline"
              size="sm"
              className="border-[#cfd9d3] bg-white/70 text-[#223532] hover:bg-white"
            >
              Sign Out
            </Button>
          </div>
        </div>
      </div>

      <div className="blud-shell py-8">
        {/* Header */}
        <div className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.22em] text-[#6a7b76]">Dashboard</p>
            <h1 className="mt-2 text-4xl font-semibold tracking-tight text-[#14201f]">Career Roadmaps</h1>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-[#61746f]">
              Manage job-specific learning plans, resume-aware project work, and interview preparation in one workspace.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 lg:min-w-[420px]">
            {[
              [roadmaps.length.toString(), "Roadmaps"],
              [
                roadmaps.reduce((total, roadmap) => total + (roadmap.roadmap_data?.phases?.length || 0), 0).toString(),
                "Phases",
              ],
              ["AI", "Enabled"],
            ].map(([value, label]) => (
              <div key={label} className="rounded-md border border-[#dfe6dd] bg-white/80 px-4 py-3 text-center shadow-sm">
                <p className="text-xl font-semibold text-[#123b35]">{value}</p>
                <p className="text-xs text-[#6a7b76]">{label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Success indicator */}
        <div className="mb-6 rounded-md border border-[#cfe2d8] bg-[#eef8f3]/90 p-4">
          <div className="flex items-center gap-2 text-[#197568]">
            <User className="w-5 h-5" />
            <span className="font-medium">Dashboard loaded successfully!</span>
          </div>
          <p className="text-[#526561] text-sm mt-1">
            Authenticated as {user.email} • {roadmaps.length} roadmap{roadmaps.length !== 1 ? "s" : ""} found
          </p>
        </div>

        {/* Roadmaps Grid */}
        {roadmaps.length === 0 ? (
          <Card className="border-[#dfe6dd] bg-white/90 shadow-[0_18px_60px_rgba(23,43,39,0.08)]">
            <CardContent className="p-12 text-center">
              <div className="w-16 h-16 bg-[#e7f2ed] rounded-md flex items-center justify-center mx-auto mb-5">
                <Plus className="w-8 h-8 text-[#197568]" />
              </div>
              <h3 className="text-2xl font-semibold text-[#14201f] mb-2">No roadmaps yet</h3>
              <p className="text-[#61746f] mb-6">Create your first job-specific roadmap to start building proof.</p>
              <Button
                onClick={() => setShowCreateForm(true)}
                className="blud-action"
              >
                <Plus className="w-4 h-4" />
                Create Your First Roadmap
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {roadmaps.map((roadmap) => (
              <Card
                key={roadmap.id}
                className="group cursor-pointer border-[#dfe6dd] bg-white/90 shadow-[0_12px_38px_rgba(23,43,39,0.06)] transition-all hover:-translate-y-1 hover:bg-white hover:shadow-[0_20px_55px_rgba(23,43,39,0.12)]"
                onClick={() => setSelectedRoadmap(roadmap)}
              >
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-[#14201f] text-lg mb-3 line-clamp-2">{roadmap.title}</CardTitle>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-[#61746f] text-sm">
                          <Building className="w-4 h-4" />
                          <span>{roadmap.company}</span>
                        </div>
                        <div className="flex items-center gap-2 text-[#61746f] text-sm">
                          <User className="w-4 h-4" />
                          <span>{roadmap.role || roadmap.roadmap_data?.role || "Target role"}</span>
                        </div>
                        <div className="flex items-center gap-2 text-[#61746f] text-sm">
                          <Calendar className="w-4 h-4" />
                          <span>{formatDate(roadmap.created_at)}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <Badge variant="secondary" className="bg-[#e7f2ed] text-[#197568] border-[#cfe2d8]">
                      {roadmap.roadmap_data?.phases?.length || 0} phases
                    </Badge>
                    <span className="flex items-center gap-1 text-[#61746f] text-sm">
                      {roadmap.roadmap_data?.timeline || "6-12 months"}
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Create Roadmap Form Modal */}
        {showCreateForm && (
          <CreateRoadmapForm
            user={user}
            onRoadmapCreated={handleRoadmapCreated}
            onCancel={() => setShowCreateForm(false)}
          />
        )}

        {/* Debug Info */}
        {debugInfo.length > 0 && (
          <details className="mt-8">
            <summary className="text-[#61746f] cursor-pointer text-sm">
              Debug Information ({debugInfo.length} logs)
            </summary>
            <div className="rounded-md border border-[#dfe6dd] bg-white/70 p-4 mt-2 max-h-60 overflow-y-auto">
              <div className="space-y-1">
                {debugInfo.map((log, index) => (
                  <div key={index} className="text-xs font-mono text-[#61746f] break-all">
                    {log}
                  </div>
                ))}
              </div>
            </div>
          </details>
        )}
      </div>
    </div>
  )
}
