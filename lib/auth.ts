import { supabase } from "./supabase"
import type { User } from "@supabase/supabase-js"

export const signInWithGoogle = async () => {
  try {
    console.log("Starting Google OAuth flow...")

    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
        queryParams: {
          access_type: "offline",
          prompt: "consent",
        },
      },
    })

    console.log("OAuth response:", { data, error })

    if (error) {
      console.error("OAuth error:", error)
      throw error
    }

    return data
  } catch (error) {
    console.error("signInWithGoogle error:", error)
    throw error
  }
}

export const signOut = async () => {
  const { error } = await supabase.auth.signOut()
  if (error) throw error
}

export const getCurrentUser = async (): Promise<User | null> => {
  const {
    data: { user },
  } = await supabase.auth.getUser()
  return user
}

export const getSession = async () => {
  const {
    data: { session },
  } = await supabase.auth.getSession()
  return session
}

// Create or update user profile
export const upsertProfile = async (user: User) => {
  const { error } = await supabase.from("profiles").upsert({
    id: user.id,
    email: user.email!,
    full_name: user.user_metadata?.full_name || user.user_metadata?.name,
    avatar_url: user.user_metadata?.avatar_url || user.user_metadata?.picture,
    updated_at: new Date().toISOString(),
  })

  if (error) throw error
}
