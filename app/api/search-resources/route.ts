import { NextResponse, type NextRequest } from "next/server"
import { curateRoadmapResources, groupResourcesByType, type RoadmapInput } from "@/lib/roadmap-curation"

export const runtime = "nodejs"
export const maxDuration = 45

interface SearchResourcesBody {
  stepTitle?: string
  skills?: string[]
  role?: string
  company?: string
  jobDescription?: string
}

function clean(value: unknown): string {
  return typeof value === "string" ? value.trim() : ""
}

function toSearchResult(resource: {
  title: string
  url: string
  description: string
  source?: string
  level?: string
  cost?: string
  estimatedTime?: string
  reason?: string
}) {
  return {
    title: resource.title,
    link: resource.url,
    snippet: resource.description,
    source: resource.source,
    level: resource.level,
    cost: resource.cost,
    estimatedTime: resource.estimatedTime,
    reason: resource.reason,
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as SearchResourcesBody
    const skills = Array.isArray(body.skills) ? body.skills.filter(Boolean) : []
    const stepTitle = clean(body.stepTitle) || "Career roadmap step"

    const input: RoadmapInput = {
      title: `${stepTitle} resources`,
      company: clean(body.company) || "Target company",
      role: clean(body.role) || stepTitle,
      jobDescription: clean(body.jobDescription) || [stepTitle, ...skills].join("\n"),
      experienceLevel: "mid-level",
      currentSkills: skills.join(", "),
    }

    const curation = await curateRoadmapResources(input)
    const grouped = groupResourcesByType(curation.resources)

    return NextResponse.json({
      resources: {
        videos: grouped.video.map(toSearchResult),
        articles: grouped.article.map(toSearchResult),
        projects: grouped.project.map(toSearchResult),
        certifications: grouped.certification.map(toSearchResult),
      },
      provider: curation.provider,
      warnings: curation.warnings,
    })
  } catch (error) {
    console.error("Error searching resources:", error)
    return NextResponse.json(
      {
        error: "Failed to search resources",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
  }
}
