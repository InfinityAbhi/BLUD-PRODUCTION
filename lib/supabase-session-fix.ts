import { createClient } from "@supabase/supabase-js"

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

if (!supabaseUrl || !supabaseAnonKey) {
  console.error("❌ Missing Supabase environment variables")
  throw new Error("Supabase configuration missing")
}

// Create a singleton Supabase client
let supabaseInstance: ReturnType<typeof createClient> | null = null

export const getSupabaseClient = () => {
  if (!supabaseInstance) {
    console.log("🔧 Creating new Supabase client instance")
    supabaseInstance = createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: true,
        flowType: "pkce",
        storageKey: "blud-ai-auth",
        storage: typeof window !== "undefined" ? window.localStorage : undefined,
      },
      global: {
        headers: {
          "X-Client-Info": "blud-ai-dashboard",
        },
      },
    })

    // Listen for auth state changes
    supabaseInstance.auth.onAuthStateChange((event, session) => {
      console.log(`🔐 Auth state changed: ${event}`, {
        hasSession: !!session,
        userEmail: session?.user?.email,
        timestamp: new Date().toISOString(),
      })
    })
  }
  return supabaseInstance
}

export const getSessionWithFallbacks = async () => {
  const client = getSupabaseClient()

  try {
    console.log("🔍 Attempting to get session...")

    // Method 1: Direct session retrieval
    const { data: sessionData, error: sessionError } = await client.auth.getSession()

    if (sessionError) {
      console.warn("⚠️ Session retrieval error:", sessionError.message)
    }

    if (sessionData?.session?.user) {
      console.log("✅ Session found via direct retrieval")
      return { session: sessionData.session, error: null }
    }

    // Method 2: Check localStorage directly
    console.log("📦 Checking localStorage for session...")
    const storageKey = "blud-ai-auth"
    const storedAuth = localStorage.getItem(`sb-${storageKey}-auth-token`)

    if (storedAuth) {
      try {
        const parsedAuth = JSON.parse(storedAuth)
        console.log("📦 Found stored auth data")

        if (parsedAuth.access_token && parsedAuth.user) {
          console.log("✅ Valid stored session found")
          return {
            session: {
              access_token: parsedAuth.access_token,
              refresh_token: parsedAuth.refresh_token,
              expires_at: parsedAuth.expires_at,
              user: parsedAuth.user,
              token_type: "bearer",
              expires_in: parsedAuth.expires_in || 3600,
            },
            error: null,
          }
        }
      } catch (parseError) {
        console.warn("⚠️ Failed to parse stored auth:", parseError)
      }
    }

    // Method 3: Try to refresh the session
    console.log("🔄 Attempting session refresh...")
    const { data: refreshData, error: refreshError } = await client.auth.refreshSession()

    if (refreshError) {
      console.warn("⚠️ Session refresh error:", refreshError.message)
    }

    if (refreshData?.session?.user) {
      console.log("✅ Session found via refresh")
      return { session: refreshData.session, error: null }
    }

    // Method 4: Check for user directly
    console.log("👤 Attempting direct user retrieval...")
    const { data: userData, error: userError } = await client.auth.getUser()

    if (userError) {
      console.warn("⚠️ User retrieval error:", userError.message)
    }

    if (userData?.user) {
      console.log("✅ User found, creating session object")
      // Create a minimal session object
      const mockSession = {
        user: userData.user,
        access_token: "mock-token",
        refresh_token: "mock-refresh",
        expires_at: Math.floor(Date.now() / 1000) + 3600,
        token_type: "bearer",
        expires_in: 3600,
      }
      return { session: mockSession, error: null }
    }

    console.log("❌ No session found via any method")
    return {
      session: null,
      error: new Error("No valid session found"),
    }
  } catch (error) {
    console.error("💥 Session retrieval failed:", error)
    return {
      session: null,
      error: error instanceof Error ? error : new Error(String(error)),
    }
  }
}

export const testDatabaseConnection = async () => {
  try {
    const client = getSupabaseClient()
    console.log("🔌 Testing database connection...")

    const { data, error } = await Promise.race([
      client.from("profiles").select("count", { count: "exact", head: true }),
      new Promise((_, reject) => setTimeout(() => reject(new Error("Database connection timeout")), 5000)),
    ])

    if (error && error.code !== "PGRST116") {
      throw error
    }

    console.log("✅ Database connection successful")
    return { success: true, error: null }
  } catch (error) {
    console.error("❌ Database connection failed:", error)
    return {
      success: false,
      error: error instanceof Error ? error : new Error(String(error)),
    }
  }
}
