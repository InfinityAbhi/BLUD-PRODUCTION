import { createClient } from "@supabase/supabase-js"

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

// Create a dedicated auth client with enhanced PKCE settings
export const createAuthClient = () => {
  return createClient(supabaseUrl, supabaseAnonKey, {
    auth: {
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInUrl: true,
      flowType: "pkce", // Explicitly set PKCE flow
      storageKey: "blud-ai-auth",
      storage: typeof window !== "undefined" ? window.localStorage : undefined,
      debug: process.env.NODE_ENV === "development",
      // Enhanced PKCE configuration
      pkce: {
        // Force PKCE to be enabled
        enabled: true,
        // Use a more secure code challenge method
        codeChallengeMethod: "S256",
      },
    },
    global: {
      headers: {
        "X-Client-Info": "blud-ai-auth-fix",
        "X-Requested-With": "XMLHttpRequest",
      },
      // Enhanced fetch with better error handling
      fetch: (url, options = {}) => {
        return fetch(url, {
          ...options,
          signal: AbortSignal.timeout(15000), // 15 second timeout
          credentials: "same-origin",
        }).catch((error) => {
          console.error("Fetch error:", error)
          throw error
        })
      },
    },
    db: {
      schema: "public",
    },
  })
}

// Test auth connectivity with enhanced diagnostics
export const testAuthConnection = async () => {
  try {
    const client = createAuthClient()

    // Test 1: Basic auth endpoint
    const response = await fetch(`${supabaseUrl}/auth/v1/settings`, {
      headers: {
        apikey: supabaseAnonKey,
        Authorization: `Bearer ${supabaseAnonKey}`,
      },
      signal: AbortSignal.timeout(5000),
    })

    if (!response.ok) {
      throw new Error(`Auth endpoint failed: ${response.status}`)
    }

    // Test 2: PKCE capability check
    const pkceTest = await fetch(`${supabaseUrl}/auth/v1/authorize`, {
      method: "HEAD",
      headers: {
        apikey: supabaseAnonKey,
      },
      signal: AbortSignal.timeout(3000),
    }).catch(() => null)

    // Test 3: Session retrieval with timeout
    const sessionPromise = client.auth.getSession()
    const timeoutPromise = new Promise((_, reject) => setTimeout(() => reject(new Error("Session timeout")), 5000))

    const result = await Promise.race([sessionPromise, timeoutPromise])

    return {
      success: true,
      authEndpoint: "Working",
      pkceSupport: pkceTest ? "Available" : "Unknown",
      session: result.data.session ? "Found" : "None",
      error: result.error?.message || null,
    }
  } catch (error) {
    return {
      success: false,
      error: error.message,
    }
  }
}
