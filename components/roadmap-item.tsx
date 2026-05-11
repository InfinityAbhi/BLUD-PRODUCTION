"use client"

import { Calendar, MoreVertical } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export interface RoadmapItemProps {
  roadmap: {
    id: string
    title: string
    company: string
    created_at: string
    stepsCount?: number
    status?: "completed" | "in-progress" | "draft"
  }
  onClick?: (id: string) => void
}

export default function RoadmapItem({ roadmap, onClick }: RoadmapItemProps) {
  const getStatusColor = (status?: string) => {
    switch (status) {
      case "completed":
        return "bg-[#e7f3ee] text-[#197568] border-[#cae2d8]"
      case "in-progress":
        return "bg-[#eef4ee] text-[#35504b] border-[#d6e1d8]"
      case "draft":
        return "bg-[#f4f1ea] text-[#795f39] border-[#e3d9c7]"
      default:
        return "bg-[#f4f1ea] text-[#795f39] border-[#e3d9c7]"
    }
  }

  return (
    <Card
      className="mb-2 cursor-pointer border-[#dfe6dd] bg-white/90 transition-all duration-200 hover:bg-white hover:shadow-md"
      onClick={() => onClick?.(roadmap.id)}
    >
      <CardContent className="p-4">
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-medium text-[#10231f] text-sm leading-tight">{roadmap.title}</h3>
          <MoreVertical className="w-3 h-3 text-[#9aa7a2]" />
        </div>
        <p className="text-xs text-[#6c7a76] mb-2">{roadmap.company}</p>
        <div className="flex items-center justify-between">
          <Badge className={`text-xs ${getStatusColor(roadmap.status)}`}>{roadmap.status ?? "n/a"}</Badge>
          <span className="text-xs text-[#7b8985]">{roadmap.stepsCount ?? 0} steps</span>
        </div>
        <div className="flex items-center gap-1 mt-2 text-xs text-[#7b8985]">
          <Calendar className="w-3 h-3" />
          {new Date(roadmap.created_at).toLocaleDateString()}
        </div>
      </CardContent>
    </Card>
  )
}
