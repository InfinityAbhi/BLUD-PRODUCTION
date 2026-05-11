import { createRouteHandlerClient } from "@supabase/auth-helpers-nextjs"
import { cookies } from "next/headers"
import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"
import { saveRoadmap, getUserRoadmaps } from "@/lib/roadmaps"

export async function POST(request: NextRequest) {
  try {
    const cookieStore = cookies()
    const supabase = createRouteHandlerClient({ cookies: () => cookieStore })

    const {
      data: { user },
    } = await supabase.auth.getUser()
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { title, company, jobDetails, roadmapData } = await request.json()

    const roadmap = await saveRoadmap(user.id, title, company, jobDetails, roadmapData)
    return NextResponse.json({ roadmap })
  } catch (error) {
    console.error("Save roadmap error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function GET(request: NextRequest) {
  try {
    const cookieStore = cookies()
    const supabase = createRouteHandlerClient({ cookies: () => cookieStore })

    const {
      data: { user },
    } = await supabase.auth.getUser()
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const roadmaps = await getUserRoadmaps(user.id)
    return NextResponse.json({ roadmaps })
  } catch (error) {
    console.error("Get roadmaps error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
