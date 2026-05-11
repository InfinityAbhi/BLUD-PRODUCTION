import { supabase } from "./supabase"

export interface RoadmapRecord {
  id: string
  user_id: string
  title: string
  company: string
  role?: string
  job_details: string
  roadmap_data: any
  created_at: string
  updated_at: string
}

export const saveRoadmap = async (
  userId: string,
  title: string,
  company: string,
  jobDetails: string,
  roadmapData: any,
): Promise<RoadmapRecord> => {
  const { data, error } = await supabase
    .from("roadmaps")
    .insert({
      user_id: userId,
      title,
      company,
      job_details: jobDetails,
      roadmap_data: roadmapData,
    })
    .select()
    .single()

  if (error) throw error
  return data
}

export const getUserRoadmaps = async (userId: string): Promise<RoadmapRecord[]> => {
  const { data, error } = await supabase
    .from("roadmaps")
    .select("*")
    .eq("user_id", userId)
    .order("updated_at", { ascending: false })

  if (error) throw error
  return data || []
}

export const getRoadmap = async (roadmapId: string, userId: string): Promise<RoadmapRecord | null> => {
  const { data, error } = await supabase.from("roadmaps").select("*").eq("id", roadmapId).eq("user_id", userId).single()

  if (error) {
    if (error.code === "PGRST116") return null // Not found
    throw error
  }
  return data
}

export const deleteRoadmap = async (roadmapId: string, userId: string): Promise<void> => {
  const { error } = await supabase.from("roadmaps").delete().eq("id", roadmapId).eq("user_id", userId)

  if (error) throw error
}
