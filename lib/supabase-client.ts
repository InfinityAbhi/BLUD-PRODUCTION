/**
 * Shared Supabase client (browser-only).
 *
 * - Creates exactly one instance on the client.
 * - During SSR / static prerender it exports a **stub** so build never fails.
 * - Still re-exports `createClient` for legacy imports.
 */

import { createClient as _createClient } from "@supabase/supabase-js"
import type { SupabaseClient } from "@supabase/supabase-js"

// Public env vars – available in the browser, but NOT during static prerender
const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL
const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

const isBrowser = typeof window !== "undefined"

let singleton: SupabaseClient | null = null

function initBrowserClient(): SupabaseClient {
  if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
    throw new Error("Missing NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_ANON_KEY")
  }
  return _createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    auth: { flowType: "pkce", autoRefreshToken: true, persistSession: true },
    global: { headers: { "X-Client-Info": "blud-ai-web" } },
  })
}

/**
 * Use this in client components.
 * In Node (build / SSR) it’s a no-op placeholder to prevent crashes.
 */
export const supabase: SupabaseClient | null = (() => {
  if (!isBrowser) return null as unknown as SupabaseClient
  if (!singleton) singleton = initBrowserClient()
  return singleton
})()

// Re-export createClient so `import { createClient } ...` keeps working.
export const createClient = _createClient
