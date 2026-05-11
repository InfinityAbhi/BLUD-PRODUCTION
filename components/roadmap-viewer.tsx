"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  Clock,
  Target,
  CheckCircle2,
  Circle,
  ExternalLink,
  Play,
  FileText,
  Code,
  Award,
  Lightbulb,
  TrendingUp,
  Users,
  BookOpen,
  Star,
  Calendar,
  ArrowRight,
  Lock,
  PartyPopper,
  Trophy,
  X,
} from "lucide-react"

interface Resource {
  title: string
  type: "video" | "article" | "project" | "certification"
  description: string
  url: string
  source?: string
  reason?: string
  level?: string
  cost?: string
  estimatedTime?: string
}

interface ProjectIdea {
  title: string
  description: string
  difficulty: "beginner" | "intermediate" | "advanced"
  deliverables: string[]
  skills: string[]
}

interface Phase {
  phase: string
  duration: string
  description: string
  skills: string[]
  milestones: string[]
  projectIdeas?: ProjectIdea[]
  resources: Resource[]
}

interface RoadmapData {
  title: string
  company: string
  role: string
  timeline: string
  overview: string
  phases: Phase[]
  keySkills: string[]
  recommendations: string[]
}

interface RoadmapViewerProps {
  roadmap: {
    id: string
    title: string
    company: string
    role: string
    roadmap_data: RoadmapData
    created_at: string
    updated_at: string
  }
  onBack: () => void
}

const getResourceIcon = (type: string) => {
  switch (type) {
    case "video":
      return <Play className="w-4 h-4 text-[#b85b38]" />
    case "article":
      return <FileText className="w-4 h-4 text-[#345f9d]" />
    case "project":
      return <Code className="w-4 h-4 text-[#197568]" />
    case "certification":
      return <Award className="w-4 h-4 text-[#a27624]" />
    default:
      return <ExternalLink className="w-4 h-4 text-gray-400" />
  }
}

const getResourceTypeColor = (type: string) => {
  switch (type) {
    case "video":
      return "bg-[#fff0ea] text-[#b85b38] border-[#ffd9c9]"
    case "article":
      return "bg-[#eef4ff] text-[#345f9d] border-[#d5e3ff]"
    case "project":
      return "bg-[#e7f2ed] text-[#197568] border-[#cfe2d8]"
    case "certification":
      return "bg-[#fff7df] text-[#8a6819] border-[#f3e2a5]"
    default:
      return "bg-[#f1f3ef] text-[#526561] border-[#dfe6dd]"
  }
}

const getResourceSource = (resource: Resource) => {
  if (resource.source) return resource.source
  try {
    return new URL(resource.url).hostname.replace(/^www\./, "")
  } catch {
    return "Resource"
  }
}

export function RoadmapViewer({ roadmap, onBack }: RoadmapViewerProps) {
  const [completedMilestones, setCompletedMilestones] = useState<Set<string>>(new Set())
  const [currentPhase, setCurrentPhase] = useState(0)
  const [showCongrats, setShowCongrats] = useState(false)
  const [hasShownCongrats, setHasShownCongrats] = useState(false)

  const data = roadmap.roadmap_data

  // Load saved progress from localStorage
  useEffect(() => {
    const savedProgress = localStorage.getItem(`roadmap-progress-${roadmap.id}`)
    if (savedProgress) {
      try {
        const parsed = JSON.parse(savedProgress)
        setCompletedMilestones(new Set(parsed.completedMilestones || []))
        setCurrentPhase(parsed.currentPhase || 0)
        setHasShownCongrats(parsed.hasShownCongrats || false)
      } catch (error) {
        console.error("Failed to load progress:", error)
      }
    }
  }, [roadmap.id])

  // Save progress to localStorage whenever it changes
  useEffect(() => {
    const progressData = {
      completedMilestones: Array.from(completedMilestones),
      currentPhase,
      hasShownCongrats,
    }
    localStorage.setItem(`roadmap-progress-${roadmap.id}`, JSON.stringify(progressData))
  }, [completedMilestones, currentPhase, hasShownCongrats, roadmap.id])

  const toggleMilestone = (milestone: string) => {
    const newCompleted = new Set(completedMilestones)
    if (newCompleted.has(milestone)) {
      newCompleted.delete(milestone)
    } else {
      newCompleted.add(milestone)
    }
    setCompletedMilestones(newCompleted)

    // Auto-advance to next phase if all milestones in current phase are completed
    const currentPhaseMilestones = data.phases[currentPhase]?.milestones || []
    const currentPhaseKeys = currentPhaseMilestones.map((_, index) => `${currentPhase}-${index}`)
    const allCurrentCompleted = currentPhaseKeys.every((key) => newCompleted.has(key))

    if (allCurrentCompleted && currentPhase < data.phases.length - 1) {
      setCurrentPhase(currentPhase + 1)
    }
  }

  const totalMilestones = data.phases.reduce((total, phase) => total + phase.milestones.length, 0)
  const completedCount = completedMilestones.size
  const progressPercentage = totalMilestones > 0 ? (completedCount / totalMilestones) * 100 : 0

  // Show congratulations when 100% complete
  useEffect(() => {
    if (progressPercentage === 100 && !hasShownCongrats) {
      setShowCongrats(true)
      setHasShownCongrats(true)
    }
  }, [progressPercentage, hasShownCongrats])

  const getPhaseStatus = (phaseIndex: number) => {
    const phaseMilestones = data.phases[phaseIndex]?.milestones || []
    const phaseKeys = phaseMilestones.map((_, index) => `${phaseIndex}-${index}`)
    const completedInPhase = phaseKeys.filter((key) => completedMilestones.has(key)).length

    if (completedInPhase === phaseMilestones.length && phaseMilestones.length > 0) {
      return "completed"
    } else if (phaseIndex === currentPhase) {
      return "current"
    } else if (phaseIndex < currentPhase) {
      return "completed"
    } else {
      return "upcoming"
    }
  }

  const getPhaseColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-[#197568] text-white"
      case "current":
        return "bg-[#123b35] text-white"
      case "upcoming":
        return "bg-[#edf2ee] text-[#526561]"
      default:
        return "bg-[#edf2ee] text-[#526561]"
    }
  }

  const getPhaseIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle2 className="w-4 h-4" />
      case "current":
        return <ArrowRight className="w-4 h-4" />
      case "upcoming":
        return <Lock className="w-4 h-4" />
      default:
        return <Circle className="w-4 h-4" />
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    })
  }

  return (
    <div className="blud-page blud-soft-bg blud-grid-bg">
      <div className="blud-shell py-8">
        {/* Congratulations Modal */}
        {showCongrats && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="relative w-full max-w-md animate-in zoom-in duration-300 rounded-lg border border-[#dfe6dd] bg-white p-8 text-center shadow-[0_28px_110px_rgba(0,0,0,0.24)]">
              <button
                onClick={() => setShowCongrats(false)}
                className="absolute top-4 right-4 text-[#8a9a95] hover:text-[#14201f]"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="mb-6">
                <div className="w-20 h-20 bg-[#e7f2ed] rounded-md flex items-center justify-center mx-auto mb-4">
                  <Trophy className="w-10 h-10 text-[#197568]" />
                </div>
                <h2 className="text-3xl font-semibold text-[#14201f] mb-2">Roadmap Complete</h2>
                <p className="text-[#61746f]">
                  You've completed your entire roadmap for {data.role} at {data.company}!
                </p>
              </div>

              <div className="space-y-4 mb-6">
                <div className="bg-[#f7f8f4] rounded-md border border-[#dfe6dd] p-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[#61746f]">Total Milestones</span>
                    <span className="text-[#14201f] font-semibold">{totalMilestones}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm mt-2">
                    <span className="text-[#61746f]">Phases Completed</span>
                    <span className="text-[#197568] font-semibold">{data.phases.length}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm mt-2">
                    <span className="text-[#61746f]">Progress</span>
                    <span className="text-[#197568] font-semibold">100%</span>
                  </div>
                </div>

                <p className="text-[#526561] text-sm">
                  You're now ready to apply for {data.role} positions! Keep practicing and building projects to maintain
                  your skills.
                </p>
              </div>

              <div className="flex gap-3">
                <Button
                  onClick={() => setShowCongrats(false)}
                  className="flex-1 blud-action"
                >
                  <PartyPopper className="w-4 h-4 mr-2" />
                  Awesome!
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <Button
            onClick={onBack}
            variant="outline"
            className="border-[#cfd9d3] bg-white/75 text-[#223532] hover:bg-white"
          >
            ← Back to Dashboard
          </Button>
          <div className="text-right">
            <div className="text-2xl font-bold text-[#123b35]">{Math.round(progressPercentage)}%</div>
            <div className="text-[#61746f] text-sm">Complete</div>
          </div>
        </div>

        {/* Roadmap Header */}
        <Card className="mb-8 border-[#dfe6dd] bg-white/90 shadow-[0_18px_60px_rgba(23,43,39,0.08)]">
          <CardHeader>
            <div className="flex items-start justify-between">
              <div>
                <CardTitle className="text-3xl font-semibold tracking-tight text-[#14201f] mb-3">{data.title}</CardTitle>
                <div className="flex flex-wrap items-center gap-4 text-[#61746f]">
                  <span className="flex items-center gap-2">
                    <Target className="w-4 h-4" />
                    {data.role} at {data.company}
                  </span>
                  <span className="flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    {data.timeline}
                  </span>
                  <span className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    {formatDate(roadmap.created_at)}
                  </span>
                </div>
              </div>
              <Badge className="bg-[#e7f2ed] text-[#197568] border-[#cfe2d8]">
                <Star className="w-3 h-3 mr-1" />
                AI Generated
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-[#526561] leading-relaxed mb-6">{data.overview}</p>

            {/* Progress Bar */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-[#61746f]">Overall Progress</span>
                <span className="text-[#334844]">
                  {completedCount} of {totalMilestones} milestones
                </span>
              </div>
              <div className="w-full bg-[#edf2ee] rounded-full h-3">
                <div
                  className="bg-[#197568] h-3 rounded-full transition-all duration-500 ease-out"
                  style={{ width: `${progressPercentage}%` }}
                />
              </div>
            </div>

            {/* Phase Progress Indicators - Scrollable for many phases */}
            <div className="mt-4">
              <ScrollArea className="w-full">
                <div className="flex items-center gap-2 pb-2" style={{ minWidth: `${data.phases.length * 120}px` }}>
                  {data.phases.map((phase, index) => {
                    const status = getPhaseStatus(index)
                    return (
                      <div key={index} className="flex items-center gap-2 flex-shrink-0">
                        <div
                          className={`px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1 whitespace-nowrap ${getPhaseColor(status)}`}
                        >
                          {getPhaseIcon(status)}
                          Phase {index + 1}
                        </div>
                        {index < data.phases.length - 1 && (
                          <ArrowRight className="w-3 h-3 text-[#8a9a95] flex-shrink-0" />
                        )}
                      </div>
                    )
                  })}
                </div>
              </ScrollArea>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-3">
            <Tabs value={currentPhase.toString()} onValueChange={(value) => setCurrentPhase(Number.parseInt(value))}>
              {/* Scrollable Tab List for unlimited phases */}
              <div className="mb-6">
                <ScrollArea className="w-full">
                  <TabsList
                    className="inline-flex border border-[#dfe6dd] bg-white/80 p-1"
                    style={{ minWidth: `${data.phases.length * 120}px` }}
                  >
                    {data.phases.map((phase, index) => {
                      const status = getPhaseStatus(index)
                      return (
                        <TabsTrigger
                          key={index}
                          value={index.toString()}
                          className={`whitespace-nowrap px-4 text-[#526561] data-[state=active]:bg-[#123b35] data-[state=active]:text-white ${
                            status === "completed" ? "bg-[#e7f2ed] text-[#197568]" : ""
                          }`}
                          disabled={status === "upcoming" && index > currentPhase + 1}
                        >
                          <div className="flex items-center gap-1">
                            {status === "completed" && <CheckCircle2 className="w-3 h-3" />}
                            {status === "current" && <ArrowRight className="w-3 h-3" />}
                            {status === "upcoming" && <Lock className="w-3 h-3" />}
                            Phase {index + 1}
                          </div>
                        </TabsTrigger>
                      )
                    })}
                  </TabsList>
                </ScrollArea>
              </div>

              {data.phases.map((phase, phaseIndex) => {
                const status = getPhaseStatus(phaseIndex)
                return (
                  <TabsContent key={phaseIndex} value={phaseIndex.toString()} className="mt-0">
                    <Card className="border-[#dfe6dd] bg-white/90 shadow-[0_18px_60px_rgba(23,43,39,0.08)]">
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <div>
                            <CardTitle className="text-xl text-[#14201f] flex items-center gap-2">
                              <span
                                className={`rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold ${getPhaseColor(status)}`}
                              >
                                {status === "completed" ? <CheckCircle2 className="w-4 h-4" /> : phaseIndex + 1}
                              </span>
                              {phase.phase}
                            </CardTitle>
                            <CardDescription className="text-[#61746f] mt-2">
                              <Clock className="w-4 h-4 inline mr-2" />
                              {phase.duration}
                            </CardDescription>
                          </div>
                          <Badge
                            className={`${
                              status === "completed"
                                ? "bg-[#197568] text-white"
                                : status === "current"
                                  ? "bg-[#123b35] text-white"
                                  : "bg-[#edf2ee] text-[#526561]"
                            }`}
                          >
                            {status === "completed" ? "Completed" : status === "current" ? "Current Phase" : "Upcoming"}
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-6">
                        <p className="text-[#526561]">{phase.description}</p>

                        {/* Skills */}
                        <div>
                          <h4 className="text-[#14201f] font-semibold mb-3 flex items-center gap-2">
                            <TrendingUp className="w-4 h-4 text-[#197568]" />
                            Skills to Develop
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {phase.skills.map((skill, index) => (
                              <Badge key={index} variant="outline" className="border-[#cfd9d3] bg-white text-[#334844]">
                                {skill}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        {/* Milestones */}
                        <div>
                          <h4 className="text-[#14201f] font-semibold mb-3 flex items-center gap-2">
                            <Target className="w-4 h-4 text-[#197568]" />
                            Milestones (
                            {
                              phase.milestones.filter((_, index) => completedMilestones.has(`${phaseIndex}-${index}`))
                                .length
                            }
                            /{phase.milestones.length})
                          </h4>
                          <div className="space-y-3">
                            {phase.milestones.map((milestone, index) => {
                              const milestoneKey = `${phaseIndex}-${index}`
                              const isCompleted = completedMilestones.has(milestoneKey)
                              return (
                                <div
                                  key={index}
                                  className={`flex items-center gap-3 p-3 rounded-lg border transition-all ${
                                    isCompleted
                                      ? "bg-[#eef8f3] border-[#cfe2d8]"
                                      : "bg-white border-[#dfe6dd] hover:bg-[#f7f8f4]"
                                  }`}
                                >
                                  <button
                                    onClick={() => toggleMilestone(milestoneKey)}
                                    className="flex-shrink-0 transition-all hover:scale-110"
                                  >
                                    {isCompleted ? (
                                      <CheckCircle2 className="w-6 h-6 text-[#197568]" />
                                    ) : (
                                      <Circle className="w-6 h-6 text-[#9aa8a3] hover:text-[#526561]" />
                                    )}
                                  </button>
                                  <span
                                    className={`text-sm transition-all ${
                                      isCompleted ? "text-[#197568] line-through" : "text-[#334844]"
                                    }`}
                                  >
                                    {milestone}
                                  </span>
                                </div>
                              )
                            })}
                          </div>
                        </div>

                        {/* Project Ideas */}
                        {phase.projectIdeas && phase.projectIdeas.length > 0 && (
                          <div>
                            <h4 className="text-[#14201f] font-semibold mb-3 flex items-center gap-2">
                              <Code className="w-4 h-4 text-[#197568]" />
                              Project Ideas
                            </h4>
                            <div className="grid gap-3">
                              {phase.projectIdeas.map((project, index) => (
                                <div
                                  key={`${project.title}-${index}`}
                                  className="rounded-md border border-[#cfe2d8] bg-[#eef8f3] p-4"
                                >
                                  <div className="flex flex-wrap items-center gap-2 mb-2">
                                    <h5 className="font-medium text-[#14201f] leading-snug">{project.title}</h5>
                                    <Badge className="text-xs bg-white text-[#197568] border-[#cfe2d8]">
                                      {project.difficulty}
                                    </Badge>
                                  </div>
                                  <p className="text-sm text-[#526561] mb-3 leading-relaxed">{project.description}</p>
                                  {project.deliverables && project.deliverables.length > 0 && (
                                    <div className="mb-3">
                                      <p className="text-xs font-medium text-[#334844] mb-2">Deliverables</p>
                                      <div className="flex flex-wrap gap-2">
                                        {project.deliverables.map((deliverable, deliverableIndex) => (
                                          <span
                                            key={`${deliverable}-${deliverableIndex}`}
                                            className="text-xs text-[#334844] bg-white rounded px-2 py-1"
                                          >
                                            {deliverable}
                                          </span>
                                        ))}
                                      </div>
                                    </div>
                                  )}
                                  {project.skills && project.skills.length > 0 && (
                                    <div className="flex flex-wrap gap-2">
                                      {project.skills.map((skill, skillIndex) => (
                                        <Badge
                                          key={`${skill}-${skillIndex}`}
                                          className="text-xs bg-white text-[#526561] border-[#dfe6dd]"
                                        >
                                          {skill}
                                        </Badge>
                                      ))}
                                    </div>
                                  )}
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Resources */}
                        <div>
                          <h4 className="text-[#14201f] font-semibold mb-3 flex items-center gap-2">
                            <BookOpen className="w-4 h-4 text-[#345f9d]" />
                            Recommended Resources
                          </h4>
                          {phase.resources && phase.resources.length > 0 ? (
                            <div className="grid gap-3">
                              {phase.resources.map((resource, index) => (
                                <div
                                  key={`${resource.url}-${index}`}
                                  className="rounded-md border border-[#dfe6dd] bg-white p-4 transition-colors hover:bg-[#f7f8f4]"
                                >
                                  <div className="flex items-start gap-3">
                                    <div className="flex-shrink-0 mt-1">{getResourceIcon(resource.type)}</div>
                                    <div className="flex-1 min-w-0">
                                      <div className="flex flex-wrap items-start gap-2 mb-2">
                                        <h5 className="font-medium text-[#14201f] leading-snug break-words">
                                          {resource.title}
                                        </h5>
                                        <Badge className={`text-xs ${getResourceTypeColor(resource.type)}`}>
                                          {resource.type}
                                        </Badge>
                                        <Badge className="text-xs bg-[#f1f3ef] text-[#526561] border-[#dfe6dd]">
                                          {getResourceSource(resource)}
                                        </Badge>
                                      </div>
                                      <p className="text-sm text-[#61746f] mb-2 leading-relaxed">
                                        {resource.description}
                                      </p>
                                      {resource.reason && (
                                        <p className="text-xs text-[#345f9d] mb-3 leading-relaxed">
                                          Why this fits: {resource.reason}
                                        </p>
                                      )}
                                      <div className="flex flex-wrap items-center gap-2 mb-3">
                                        {resource.level && (
                                          <span className="text-xs text-[#334844] bg-[#f1f3ef] rounded px-2 py-1">
                                            {resource.level}
                                          </span>
                                        )}
                                        {resource.cost && (
                                          <span className="text-xs text-[#334844] bg-[#f1f3ef] rounded px-2 py-1">
                                            {resource.cost}
                                          </span>
                                        )}
                                        {resource.estimatedTime && (
                                          <span className="text-xs text-[#334844] bg-[#f1f3ef] rounded px-2 py-1">
                                            {resource.estimatedTime}
                                          </span>
                                        )}
                                      </div>
                                      <Button
                                        size="sm"
                                        variant="outline"
                                        className="border-[#cfd9d3] bg-white text-[#223532] hover:bg-[#f7f8f4]"
                                        onClick={() => window.open(resource.url, "_blank")}
                                      >
                                        <ExternalLink className="w-3 h-3 mr-2" />
                                        Open Resource
                                      </Button>
                                    </div>
                                  </div>
                                </div>
                              ))}
                            </div>
                          ) : (
                            <div className="text-center py-8 text-[#61746f]">
                              <BookOpen className="w-12 h-12 mx-auto mb-3 opacity-50" />
                              <p>No resources available for this phase</p>
                            </div>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>
                )
              })}
            </Tabs>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Stats */}
            <Card className="border-[#dfe6dd] bg-white/90 shadow-[0_12px_38px_rgba(23,43,39,0.06)]">
              <CardHeader>
                <CardTitle className="text-lg text-[#14201f]">Progress Overview</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-[#61746f]">Current Phase</span>
                  <span className="text-[#14201f] font-semibold">
                    {currentPhase + 1} of {data.phases.length}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#61746f]">Completed Phases</span>
                  <span className="text-[#197568] font-semibold">
                    {data.phases.filter((_, index) => getPhaseStatus(index) === "completed").length}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#61746f]">Total Milestones</span>
                  <span className="text-[#14201f] font-semibold">{totalMilestones}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#61746f]">Completed</span>
                  <span className="text-[#197568] font-semibold">{completedCount}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#61746f]">Estimated Timeline</span>
                  <span className="text-[#14201f] font-semibold">{data.timeline}</span>
                </div>
              </CardContent>
            </Card>

            {/* Key Skills */}
            <Card className="border-[#dfe6dd] bg-white/90 shadow-[0_12px_38px_rgba(23,43,39,0.06)]">
              <CardHeader>
                <CardTitle className="text-lg text-[#14201f] flex items-center gap-2">
                  <Lightbulb className="w-5 h-5 text-[#a27624]" />
                  Key Skills
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {data.keySkills.map((skill, index) => (
                    <Badge key={index} className="bg-[#eef4ff] text-[#345f9d] border-[#d5e3ff]">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Recommendations */}
            <Card className="border-[#dfe6dd] bg-white/90 shadow-[0_12px_38px_rgba(23,43,39,0.06)]">
              <CardHeader>
                <CardTitle className="text-lg text-[#14201f] flex items-center gap-2">
                  <Users className="w-5 h-5 text-[#197568]" />
                  Recommendations
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-64">
                  <ul className="space-y-3">
                    {data.recommendations.map((rec, index) => (
                      <li key={index} className="text-sm text-[#526561] flex items-start gap-2">
                        <span className="text-[#197568] mt-1">•</span>
                        <span>{rec}</span>
                      </li>
                    ))}
                  </ul>
                </ScrollArea>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

export default RoadmapViewer
