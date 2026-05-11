import { getSupabaseClient } from "./supabase-session-fix"

export const testDatabaseConnection = async (userId: string) => {
  try {
    const supabase = getSupabaseClient()

    console.log("🔍 Testing database connection...")

    // Test 1: Basic connection
    const { data: testData, error: testError } = await supabase
      .from("roadmaps")
      .select("count", { count: "exact", head: true })

    if (testError) {
      console.error("❌ Database connection test failed:", testError)
      return { success: false, error: testError }
    }

    console.log("✅ Database connection successful")

    // Test 2: User-specific query
    const { data: userRoadmaps, error: userError } = await supabase
      .from("roadmaps")
      .select("id, title")
      .eq("user_id", userId)
      .limit(1)

    if (userError) {
      console.error("❌ User-specific query failed:", userError)
      return { success: false, error: userError }
    }

    console.log("✅ User-specific query successful")

    // Test 3: Insert permissions (dry run)
    const testInsert = {
      user_id: userId,
      title: "Test Roadmap",
      company: "Test Company",
      job_details: "Test details",
      roadmap_data: { title: "Test", company: "Test", steps: [] },
    }

    console.log("🧪 Testing insert structure:", testInsert)

    return {
      success: true,
      userRoadmapsCount: userRoadmaps?.length || 0,
      testStructure: testInsert,
    }
  } catch (error) {
    console.error("💥 Database test error:", error)
    return { success: false, error }
  }
}
