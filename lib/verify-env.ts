// Add this verification function
export const verifyEnvironmentVariables = () => {
  const requiredVars = {
    NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
    NEXT_PUBLIC_SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  }

  console.log("🔍 Environment Variables Check:")

  Object.entries(requiredVars).forEach(([key, value]) => {
    if (!value) {
      console.error(`❌ ${key} is missing!`)
    } else {
      console.log(`✅ ${key}: ${value.substring(0, 20)}...`)
    }
  })

  // Verify Supabase URL format
  const supabaseUrl = requiredVars.NEXT_PUBLIC_SUPABASE_URL
  if (supabaseUrl && !supabaseUrl.includes(".supabase.co")) {
    console.warn(`⚠️ Supabase URL format looks incorrect: ${supabaseUrl}`)
  }

  return {
    isValid: Object.values(requiredVars).every(Boolean),
    vars: requiredVars,
  }
}
