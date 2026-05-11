"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { supabase } from "@/lib/supabase"

export function DebugPanel() {
  const [debugInfo, setDebugInfo] = useState<any>(null)
  const [loading, setLoading] = useState(false)

  const checkConfiguration = async () => {
    setLoading(true)
    const info = {
      supabaseUrl: process.env.NEXT_PUBLIC_SUPABASE_URL ? "Set" : "Missing",
      supabaseAnonKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ? "Set" : "Missing",
      currentUrl: window.location.href,
      userAgent: navigator.userAgent,
      timestamp: new Date().toISOString(),
    }

    try {
      // Test Supabase connection
      const { data, error } = await supabase.auth.getSession()
      info.supabaseConnection = error ? `Error: ${error.message}` : "Connected"
      info.currentSession = data.session ? "Active" : "None"
    } catch (err) {
      info.supabaseConnection = `Error: ${err.message}`
    }

    setDebugInfo(info)
    setLoading(false)
  }

  return (
    <Card className="mt-4 border-[#dfe6dd] bg-white/80">
      <CardHeader>
        <CardTitle className="text-[#10231f] text-sm">Debug Information</CardTitle>
      </CardHeader>
      <CardContent>
        <Button onClick={checkConfiguration} disabled={loading} className="mb-4 blud-action">
          {loading ? "Checking..." : "Check Configuration"}
        </Button>

        {debugInfo && (
          <div className="space-y-2 text-xs">
            {Object.entries(debugInfo).map(([key, value]) => (
              <div key={key} className="flex justify-between">
                <span className="text-[#6c7a76]">{key}:</span>
                <span className="font-mono text-[#10231f]">{String(value)}</span>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
