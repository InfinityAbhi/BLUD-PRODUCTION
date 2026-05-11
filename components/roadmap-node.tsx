"use client"

import { Handle, Position } from "@xyflow/react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Clock, CheckCircle } from "lucide-react"

interface RoadmapNodeProps {
  data: {
    step: {
      id: string
      title: string
      description: string
      skills: string[]
      timeframe: string
    }
    onSelect: () => void
    isSelected: boolean
  }
}

export function RoadmapNode({ data }: RoadmapNodeProps) {
  const { step, onSelect, isSelected } = data

  return (
    <div className="relative">
      <Handle type="target" position={Position.Top} />

      <Card
        className={`w-64 cursor-pointer transition-all duration-200 hover:shadow-lg ${
          isSelected ? "ring-2 ring-[#197568] shadow-lg bg-white" : "hover:shadow-md bg-white/90"
        }`}
        onClick={onSelect}
      >
        <CardContent className="p-4">
          <div className="flex items-start justify-between mb-2">
            <h3 className="font-semibold text-sm text-[#10231f] leading-tight">{step.title}</h3>
            <CheckCircle className="w-4 h-4 text-[#197568] flex-shrink-0 ml-2" />
          </div>

          <p className="text-xs text-[#526561] mb-3 line-clamp-2">{step.description}</p>

          <div className="flex items-center gap-1 mb-3">
            <Clock className="w-3 h-3 text-[#7b8985]" />
            <span className="text-xs text-[#6c7a76]">{step.timeframe}</span>
          </div>

          <div className="flex flex-wrap gap-1">
            {step.skills.slice(0, 2).map((skill, index) => (
              <Badge key={index} variant="secondary" className="bg-[#eef4ee] text-xs text-[#35504b] px-2 py-0">
                {skill}
              </Badge>
            ))}
            {step.skills.length > 2 && (
              <Badge variant="outline" className="border-[#cfd9d3] text-xs text-[#6c7a76] px-2 py-0">
                +{step.skills.length - 2}
              </Badge>
            )}
          </div>
        </CardContent>
      </Card>

      <Handle type="source" position={Position.Bottom} />
    </div>
  )
}

export default RoadmapNode
