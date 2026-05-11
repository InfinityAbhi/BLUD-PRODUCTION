import { supabase } from "./supabase"

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

export const createAuthClient = () => supabase

export const testAuthConnection = async () => {
  try {
    const response = await fetch(`${supabaseUrl}/auth/v1/settings`, {
      headers: {
        apikey: supabaseAnonKey!,
        Authorization: `Bearer ${supabaseAnonKey}`,
      },
      signal: AbortSignal.timeout(5000),
    })

    if (!response.ok) {
      throw new Error(`Auth endpoint failed: ${response.status}`)
    }

    const { data, error } = await supabase.auth.getSession()

    return {
      success: true,
      authEndpoint: "Working",
      session: data.session ? "Found" : "None",
      error: error?.message || null,
    }
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : String(error),
    }
  }
}
