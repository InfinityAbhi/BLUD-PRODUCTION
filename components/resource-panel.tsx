"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ScrollArea } from "@/components/ui/scroll-area"
import { X, ExternalLink, Play, BookOpen, Code, Award, Loader2 } from "lucide-react"

interface ResourcePanelProps {
  step: {
    id: string
    title: string
    description: string
    skills: string[]
    timeframe: string
    projects?: Array<{
      title: string
      description: string
      difficulty: string
      technologies: string[]
    }>
    certifications?: Array<{
      name: string
      provider: string
      difficulty: string
      cost: string
      description: string
    }>
    resources: {
      videos: string[]
      articles: string[]
      projects: string[]
      certifications: string[]
    }
    prerequisites: string[]
  }
  onClose: () => void
}

interface SearchResult {
  title: string
  link: string
  snippet: string
  source?: string
  level?: string
  cost?: string
  estimatedTime?: string
  reason?: string
}

export function ResourcePanel({ step, onClose }: ResourcePanelProps) {
  const [searchResults, setSearchResults] = useState<{
    videos: SearchResult[]
    articles: SearchResult[]
    projects: SearchResult[]
    certifications: SearchResult[]
  }>({
    videos: [],
    articles: [],
    projects: [],
    certifications: [],
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchResources = async () => {
      setLoading(true)
      try {
        const response = await fetch("/api/search-resources", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            stepTitle: step.title,
            skills: step.skills,
          }),
        })

        if (response.ok) {
          const data = await response.json()
          setSearchResults(data.resources)
        }
      } catch (error) {
        console.error("Error fetching resources:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchResources()
  }, [step])

  const ResourceList = ({
    resources,
    icon: Icon,
    type,
  }: {
    resources: SearchResult[]
    icon: any
    type: string
  }) => (
    <div className="space-y-3">
      {loading ? (
        <div className="flex items-center justify-center py-8">
          <Loader2 className="w-6 h-6 animate-spin text-[#197568]" />
          <span className="ml-2 text-[#6c7a76]">Loading {type}...</span>
        </div>
      ) : resources.length > 0 ? (
        resources.map((resource, index) => (
          <Card key={index} className="border-[#dfe6dd] bg-white/90 transition-shadow hover:shadow-md">
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <Icon className="w-5 h-5 text-[#197568] flex-shrink-0 mt-0.5" />
                <div className="flex-1 min-w-0">
                  <h4 className="font-medium text-xs text-[#10231f] mb-1 line-clamp-2 break-words">{resource.title}</h4>
                  <p className="text-xs text-[#526561] mb-2 line-clamp-2 break-words">{resource.snippet}</p>
                  <div className="flex flex-wrap gap-1 mb-2">
                    {resource.source && (
                      <Badge className="text-[10px] bg-[#eef4ee] text-[#35504b] border-[#d6e1d8]">
                        {resource.source}
                      </Badge>
                    )}
                    {resource.level && (
                      <Badge className="text-[10px] bg-[#eef4ee] text-[#35504b] border-[#d6e1d8]">
                        {resource.level}
                      </Badge>
                    )}
                    {resource.cost && (
                      <Badge className="text-[10px] bg-[#eef4ee] text-[#35504b] border-[#d6e1d8]">
                        {resource.cost}
                      </Badge>
                    )}
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    className="h-7 border-[#cfd9d3] bg-white/70 text-xs text-[#223532] hover:bg-white"
                    onClick={() => window.open(resource.link, "_blank")}
                  >
                    <ExternalLink className="w-3 h-3 mr-1" />
                    Open
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))
      ) : (
        <div className="text-center py-8 text-[#6c7a76]">
          <Icon className="w-8 h-8 mx-auto mb-2 text-[#a7b4af]" />
          <p className="text-sm">No {type} found</p>
        </div>
      )}
    </div>
  )

  return (
    <div className="w-full max-w-96 min-w-80 bg-[#f9fbf7]/95 border-l border-[#dfe6dd] shadow-lg flex flex-col h-full overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-[#dfe6dd] bg-white/80 flex-shrink-0">
        <div className="flex items-start justify-between">
          <div className="flex-1 min-w-0 pr-2">
            <h2 className="font-semibold text-[#10231f] mb-1 text-sm truncate">{step.title}</h2>
            <p className="text-xs text-[#526561] mb-2 line-clamp-2">{step.description}</p>
            <div className="flex items-center gap-2 text-xs text-[#6c7a76]">
              <span>{step.timeframe}</span>
            </div>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="text-[#6c7a76] hover:text-[#10231f] hover:bg-[#eef4ee] flex-shrink-0"
          >
            <X className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Skills */}
      <div className="p-4 border-b border-[#dfe6dd] flex-shrink-0">
        <h3 className="text-xs font-medium text-[#35504b] mb-2">Skills to Learn</h3>
        <div className="flex flex-wrap gap-1">
          {step.skills.map((skill, index) => (
            <Badge key={index} variant="secondary" className="text-xs bg-[#eef4ee] text-[#35504b] border-[#d6e1d8]">
              {skill}
            </Badge>
          ))}
        </div>
      </div>

      {/* Built-in Projects and Certifications */}
      {(step.projects && step.projects.length > 0) || (step.certifications && step.certifications.length > 0) ? (
        <div className="p-4 border-b border-[#dfe6dd] flex-shrink-0">
          <h3 className="text-sm font-medium text-[#10231f] mb-3">Recommended for this Step</h3>

          {step.projects && step.projects.length > 0 && (
            <div className="mb-4">
              <h4 className="text-xs font-medium text-[#197568] mb-2 flex items-center gap-1">
                <Code className="w-3 h-3" />
                Projects
              </h4>
              <div className="space-y-2">
                {step.projects.slice(0, 2).map((project, index) => (
                  <div key={index} className="text-xs bg-[#eef4ee] border border-[#d6e1d8] p-2 rounded">
                    <div className="font-medium text-[#123b35] truncate">{project.title}</div>
                    <div className="text-[#526561] mt-1 line-clamp-2">{project.description}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {step.certifications && step.certifications.length > 0 && (
            <div>
              <h4 className="text-xs font-medium text-[#8f5a1e] mb-2 flex items-center gap-1">
                <Award className="w-3 h-3" />
                Certifications
              </h4>
              <div className="space-y-2">
                {step.certifications.slice(0, 2).map((cert, index) => (
                  <div key={index} className="text-xs bg-[#fff5e5] border border-[#ebd6b3] p-2 rounded">
                    <div className="font-medium text-[#8f5a1e] truncate">{cert.name}</div>
                    <div className="text-[#795f39] truncate">
                      {cert.provider} • {cert.cost}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      ) : null}

      {/* Resources */}
      <div className="flex-1 overflow-hidden min-h-0">
        <Tabs defaultValue="videos" className="h-full flex flex-col">
          <TabsList className="grid w-full grid-cols-4 m-4 mb-0 bg-white/80 border border-[#dfe6dd] flex-shrink-0">
            <TabsTrigger
              value="videos"
              className="text-xs text-[#526561] data-[state=active]:bg-[#123b35] data-[state=active]:text-white"
            >
              <Play className="w-3 h-3 mr-1" />
              Videos
            </TabsTrigger>
            <TabsTrigger
              value="articles"
              className="text-xs text-[#526561] data-[state=active]:bg-[#123b35] data-[state=active]:text-white"
            >
              <BookOpen className="w-3 h-3 mr-1" />
              Articles
            </TabsTrigger>
            <TabsTrigger
              value="projects"
              className="text-xs text-[#526561] data-[state=active]:bg-[#123b35] data-[state=active]:text-white"
            >
              <Code className="w-3 h-3 mr-1" />
              Projects
            </TabsTrigger>
            <TabsTrigger
              value="certifications"
              className="text-xs text-[#526561] data-[state=active]:bg-[#123b35] data-[state=active]:text-white"
            >
              <Award className="w-3 h-3 mr-1" />
              Certs
            </TabsTrigger>
          </TabsList>

          <div className="flex-1 overflow-hidden min-h-0">
            <TabsContent value="videos" className="h-full m-0">
              <ScrollArea className="h-full">
                <div className="p-4">
                  <ResourceList resources={searchResults.videos} icon={Play} type="videos" />
                </div>
              </ScrollArea>
            </TabsContent>

            <TabsContent value="articles" className="h-full m-0">
              <ScrollArea className="h-full">
                <div className="p-4">
                  <ResourceList resources={searchResults.articles} icon={BookOpen} type="articles" />
                </div>
              </ScrollArea>
            </TabsContent>

            <TabsContent value="projects" className="h-full m-0">
              <ScrollArea className="h-full">
                <div className="p-4">
                  <ResourceList resources={searchResults.projects} icon={Code} type="projects" />
                </div>
              </ScrollArea>
            </TabsContent>

            <TabsContent value="certifications" className="h-full m-0">
              <ScrollArea className="h-full">
                <div className="p-4">
                  <ResourceList resources={searchResults.certifications} icon={Award} type="certifications" />
                </div>
              </ScrollArea>
            </TabsContent>
          </div>
        </Tabs>
      </div>
    </div>
  )
}
