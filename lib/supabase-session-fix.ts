import { supabase } from "./supabase"

export const getSupabaseClient = () => supabase

export const getSessionWithFallbacks = async () => {
  try {
    const { data: sessionData, error: sessionError } = await supabase.auth.getSession()

    if (sessionData?.session?.user) {
      return { session: sessionData.session, error: null }
    }

    if (sessionError) {
      console.warn("Session retrieval error:", sessionError.message)
    }

    const { data: refreshData, error: refreshError } = await supabase.auth.refreshSession()

    if (refreshData?.session?.user) {
      return { session: refreshData.session, error: null }
    }

    if (refreshError) {
      console.warn("Session refresh error:", refreshError.message)
    }

    const { data: userData, error: userError } = await supabase.auth.getUser()

    if (userData?.user) {
      return {
        session: {
          user: userData.user,
          access_token: "",
          refresh_token: "",
          expires_at: Math.floor(Date.now() / 1000) + 3600,
          token_type: "bearer",
          expires_in: 3600,
        },
        error: null,
      }
    }

    if (userError) {
      console.warn("User retrieval error:", userError.message)
    }

    return {
      session: null,
      error: null,
    }
  } catch (error) {
    return {
      session: null,
      error: error instanceof Error ? error : new Error(String(error)),
    }
  }
}

export const testDatabaseConnection = async () => {
  try {
    const { error } = await supabase.from("profiles").select("count", { count: "exact", head: true })

    if (error && error.code !== "PGRST116") {
      throw error
    }

    return { success: true, error: null }
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error : new Error(String(error)),
    }
  }
}
