import { createClient } from "@supabase/supabase-js"

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!

const supabase = createClient(supabaseUrl, supabaseServiceKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false,
  },
})

export async function setupDatabase() {
  console.log("🔧 Setting up database...")

  try {
    // Create the roadmaps table if it doesn't exist
    const { error: createError } = await supabase.rpc("exec_sql", {
      sql: `
        CREATE TABLE IF NOT EXISTS public.roadmaps (
          id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
          user_id UUID NOT NULL,
          title TEXT NOT NULL,
          company TEXT NOT NULL,
          role TEXT,
          roadmap_data JSONB NOT NULL,
          created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
          updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
        );
        
        CREATE INDEX IF NOT EXISTS idx_roadmaps_user_id ON public.roadmaps(user_id);
        CREATE INDEX IF NOT EXISTS idx_roadmaps_created_at ON public.roadmaps(created_at DESC);
        
        ALTER TABLE public.roadmaps ENABLE ROW LEVEL SECURITY;
        
        DROP POLICY IF EXISTS "Users can insert their own roadmaps" ON public.roadmaps;
        CREATE POLICY "Users can insert their own roadmaps" ON public.roadmaps
          FOR INSERT WITH CHECK (user_id = auth.uid());
          
        DROP POLICY IF EXISTS "Users can view their own roadmaps" ON public.roadmaps;
        CREATE POLICY "Users can view their own roadmaps" ON public.roadmaps
          FOR SELECT USING (user_id = auth.uid());
        
        GRANT ALL ON public.roadmaps TO authenticated;
        GRANT ALL ON public.roadmaps TO service_role;
      `,
    })

    if (createError) {
      console.error("❌ Failed to create table:", createError)
      return {
        success: false,
        error: `Failed to create table: ${createError.message}`,
      }
    }

    console.log("✅ Database setup completed")
    return { success: true }
  } catch (error) {
    console.error("💥 Database setup failed:", error)
    return {
      success: false,
      error: error instanceof Error ? error.message : "Unknown error",
    }
  }
}

export async function testDatabaseConnection() {
  console.log("🔌 Testing database connection...")

  try {
    const { error } = await supabase.from("roadmaps").select("count", { count: "exact", head: true })

    if (error && error.code !== "PGRST116") {
      console.error("❌ Database connection failed:", error)
      return {
        success: false,
        error: `Database connection failed: ${error.message}`,
      }
    }

    console.log("✅ Database connection successful")
    return { success: true }
  } catch (error) {
    console.error("💥 Database connection test failed:", error)
    return {
      success: false,
      error: error instanceof Error ? error.message : "Unknown error",
    }
  }
}
