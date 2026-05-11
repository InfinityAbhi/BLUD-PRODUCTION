"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { ArrowLeft, ArrowDown, Code, Award, BookOpen, CheckCircle, Target, Linkedin } from "lucide-react"
import { ResourcePanel } from "@/components/resource-panel"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface RoadmapFlowProps {
  roadmap: {
    title: string
    company: string
    steps: Array<{
      id: string
      title: string
      description: string
      skills: string[]
      timeframe: string
      leetcode?: {
        required: boolean
        target: string
        focus: string[]
      }
      projects: Array<{
        title: string
        description: string
        difficulty: string
        technologies: string[]
      }>
      certifications: Array<{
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
    }>
  }
  onBack: () => void
}

export function RoadmapFlow({ roadmap, onBack }: RoadmapFlowProps) {
  const [selectedStep, setSelectedStep] = useState<string | null>(null)
  const [expandedProjects, setExpandedProjects] = useState<{ [key: string]: boolean }>({})
  const [expandedCerts, setExpandedCerts] = useState<{ [key: string]: boolean }>({})

  const selectedStepData = roadmap.steps.find((step) => step.id === selectedStep)

  const toggleProjects = (stepId: string) => {
    setExpandedProjects((prev) => ({ ...prev, [stepId]: !prev[stepId] }))
  }

  const toggleCerts = (stepId: string) => {
    setExpandedCerts((prev) => ({ ...prev, [stepId]: !prev[stepId] }))
  }

  // Check if this is the final step (portfolio projects)
  const isPortfolioStep = (stepIndex: number) => {
    return stepIndex === roadmap.steps.length - 1
  }

  // Check if this is the certifications step (second to last)
  const isCertificationStep = (stepIndex: number) => {
    return stepIndex === roadmap.steps.length - 2
  }

  return (
    <div className="blud-page blud-soft-bg blud-grid-bg h-screen flex flex-col">
      {/* Header */}
      <div className="bg-[#f9fbf7]/90 backdrop-blur-xl shadow-sm border-b border-[#dfe6dd] px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" onClick={onBack} className="flex items-center gap-2 text-[#35504b] hover:bg-white/70">
            <ArrowLeft className="w-4 h-4" />
            Back
          </Button>
          <div className="flex items-center gap-3">
            <div className="relative">
              <img src="/blud-logo.png" alt="Blud AI" className="w-8 h-8 object-contain" />
            </div>
            <div>
              <h1 className="text-base font-semibold text-[#10231f]">
                {roadmap.title} at {roadmap.company}
              </h1>
              <p className="text-xs text-[#6c7a76]">{roadmap.steps.length} steps • Click any step to explore</p>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="sm"
            className="text-[#526561] hover:text-[#10231f] hover:bg-white/70"
            onClick={() =>
              window.open(
                "https://www.linkedin.com/company/blud-ai?trk=public_profile_experience-item_profile-section-card_image-click",
                "_blank",
              )
            }
          >
            <Linkedin className="w-4 h-4 mr-1" />
            Follow Blud AI
          </Button>
          <div className="text-xs text-[#7b8985]">by Abhishek Bote</div>
        </div>
      </div>

      {/* Main Content - Better responsive layout */}
      <div className="flex-1 overflow-hidden">
        <div className="flex h-full">
          {/* Compact Vertical Flowchart - Better responsive width */}
          <div
            className={`transition-all duration-300 overflow-auto ${selectedStepData ? "flex-1 min-w-0" : "w-full"}`}
          >
            <div className={`p-4 mx-auto ${selectedStepData ? "max-w-3xl" : "max-w-4xl"}`}>
              <div className="space-y-3">
                {roadmap.steps.map((step, index) => (
                  <div key={step.id} className="flex flex-col items-center">
                    {/* Compact Step Card */}
                    <div className="w-full">
                      <Card
                        className={`cursor-pointer transition-all duration-200 hover:shadow-lg ${
                          selectedStep === step.id
                            ? "ring-2 ring-[#197568] shadow-lg bg-white"
                            : "bg-white/90 hover:bg-white"
                        } ${
                          isPortfolioStep(index)
                            ? "border-2 border-[#cae2d8] bg-[#eef4ee]"
                            : isCertificationStep(index)
                              ? "border-2 border-[#ebd6b3] bg-[#fff5e5]"
                              : "border border-[#dfe6dd]"
                        } backdrop-blur-sm`}
                        onClick={() => setSelectedStep(step.id)}
                      >
                        <CardContent className="p-4">
                          <div className="flex items-center gap-3">
                            {/* Step Number */}
                            <div
                              className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0 ${
                                isPortfolioStep(index)
                                  ? "bg-[#e7f3ee] text-[#197568] border border-[#cae2d8]"
                                  : isCertificationStep(index)
                                    ? "bg-[#fff5e5] text-[#8f5a1e] border border-[#ebd6b3]"
                                    : "bg-[#eef4ee] text-[#35504b] border border-[#d6e1d8]"
                              }`}
                            >
                              {index + 1}
                            </div>

                            {/* Main Content */}
                            <div className="flex-1 min-w-0">
                              <div className="flex items-start justify-between mb-2">
                                <div className="flex items-center gap-2">
                                  <h3 className="font-semibold text-xs text-[#10231f] leading-tight">{step.title}</h3>
                                  {isPortfolioStep(index) && (
                                    <Badge
                                      variant="secondary"
                                      className="text-xs bg-[#e7f3ee] text-[#197568] border-[#cae2d8]"
                                    >
                                      Final Step
                                    </Badge>
                                  )}
                                  {isCertificationStep(index) && (
                                    <Badge
                                      variant="secondary"
                                      className="text-xs bg-[#fff5e5] text-[#8f5a1e] border-[#ebd6b3]"
                                    >
                                      Certifications
                                    </Badge>
                                  )}
                                </div>
                                <div className="flex items-center gap-2 ml-2">
                                  <CheckCircle className="w-4 h-4 text-[#197568] flex-shrink-0" />
                                  <span className="text-xs text-[#526561] bg-[#eef4ee] px-2 py-1 rounded-full whitespace-nowrap">
                                    {step.timeframe}
                                  </span>
                                </div>
                              </div>

                              <p className="text-xs text-[#526561] mb-2 line-clamp-1">{step.description}</p>

                              {/* LeetCode Requirements - Only show when required */}
                              {step.leetcode?.required && (
                                <div className="mb-2 p-2 bg-[#fff5e5] border border-[#ebd6b3] rounded">
                                  <div className="flex items-center gap-2 mb-1">
                                    <Target className="w-3 h-3 text-[#8f5a1e]" />
                                    <span className="text-xs font-medium text-[#8f5a1e]">LeetCode Practice</span>
                                  </div>
                                  <p className="text-xs text-[#795f39] font-medium">{step.leetcode.target}</p>
                                  {step.leetcode.focus.length > 0 && (
                                    <div className="flex flex-wrap gap-1 mt-1">
                                      {step.leetcode.focus.slice(0, 3).map((topic, idx) => (
                                        <span
                                          key={idx}
                                          className="text-xs bg-white/70 text-[#795f39] px-1 py-0.5 rounded"
                                        >
                                          {topic}
                                        </span>
                                      ))}
                                      {step.leetcode.focus.length > 3 && (
                                        <span className="text-xs text-[#8f5a1e]">
                                          +{step.leetcode.focus.length - 3}
                                        </span>
                                      )}
                                    </div>
                                  )}
                                </div>
                              )}

                              {/* Skills Preview */}
                              <div className="flex items-center gap-2 mb-2">
                                <div className="flex flex-wrap gap-1">
                                  {step.skills.slice(0, 3).map((skill, skillIndex) => (
                                    <Badge
                                      key={skillIndex}
                                      variant="secondary"
                                      className="text-xs px-2 py-0 bg-[#eef4ee] text-[#35504b] border-[#d6e1d8]"
                                    >
                                      {skill}
                                    </Badge>
                                  ))}
                                  {step.skills.length > 3 && (
                                    <Badge
                                      variant="outline"
                                      className="text-xs px-2 py-0 text-[#6c7a76] border-[#cfd9d3]"
                                    >
                                      +{step.skills.length - 3}
                                    </Badge>
                                  )}
                                </div>
                              </div>

                              {/* Quick Action Buttons */}
                              <div className="flex gap-2">
                                {/* Only show Projects button for portfolio step */}
                                {isPortfolioStep(index) && (
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={(e) => {
                                      e.stopPropagation()
                                      toggleProjects(step.id)
                                    }}
                                    className="h-6 px-2 text-xs flex items-center gap-1 bg-[#e7f3ee] text-[#197568] hover:bg-[#d9ebe3] border border-[#cae2d8]"
                                  >
                                    <Code className="w-3 h-3" />
                                    Projects ({step.projects?.length || 0})
                                  </Button>
                                )}

                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={(e) => {
                                    e.stopPropagation()
                                    toggleCerts(step.id)
                                  }}
                                  className={`h-6 px-2 text-xs flex items-center gap-1 ${
                                    isCertificationStep(index)
                                      ? "bg-[#fff5e5] text-[#8f5a1e] hover:bg-[#f4e6cc] border border-[#ebd6b3]"
                                      : "bg-[#eef4ee] text-[#35504b] hover:bg-[#dce8df] border border-[#d6e1d8]"
                                  }`}
                                >
                                  <Award className="w-3 h-3" />
                                  Certs ({step.certifications?.length || 0})
                                </Button>

                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={(e) => {
                                    e.stopPropagation()
                                    setSelectedStep(step.id)
                                  }}
                                  className="h-6 px-2 text-xs flex items-center gap-1 bg-[#eef4ee] text-[#35504b] hover:bg-[#dce8df] border border-[#d6e1d8]"
                                >
                                  <BookOpen className="w-3 h-3" />
                                  Resources
                                </Button>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>

                      {/* Expanded Projects Section - Only for portfolio step */}
                      {expandedProjects[step.id] && step.projects && isPortfolioStep(index) && (
                        <Card className="mt-2 border-l-4 border-l-[#197568] bg-white/90 backdrop-blur-sm border border-[#cae2d8]">
                          <CardContent className="p-3">
                            <h4 className="text-xs font-semibold text-[#10231f] mb-2 flex items-center gap-2">
                              <Code className="w-4 h-4 text-[#197568]" />
                              Portfolio Projects for Your Resume
                            </h4>
                            <div className="grid gap-2">
                              {step.projects.map((project, projectIndex) => (
                                <div
                                  key={projectIndex}
                                  className="border border-[#cae2d8] rounded p-2 bg-[#eef4ee]"
                                >
                                  <div className="flex justify-between items-start mb-1">
                                    <h5 className="font-medium text-sm text-[#10231f]">{project.title}</h5>
                                    <Badge
                                      variant={
                                        project.difficulty === "Beginner"
                                          ? "secondary"
                                          : project.difficulty === "Intermediate"
                                            ? "default"
                                            : "destructive"
                                      }
                                      className="text-xs bg-white/80 border-[#d6e1d8] text-[#35504b]"
                                    >
                                      {project.difficulty}
                                    </Badge>
                                  </div>
                                  <p className="text-xs text-[#526561] mb-2">{project.description}</p>
                                  <div className="flex flex-wrap gap-1">
                                    {project.technologies.map((tech, techIndex) => (
                                      <span
                                        key={techIndex}
                                        className="text-xs bg-white/80 text-[#197568] px-2 py-0.5 rounded border border-[#cae2d8]"
                                      >
                                        {tech}
                                      </span>
                                    ))}
                                  </div>
                                </div>
                              ))}
                            </div>
                          </CardContent>
                        </Card>
                      )}

                      {/* Expanded Certifications Section */}
                      {expandedCerts[step.id] && step.certifications && (
                        <Card
                          className={`mt-2 border-l-4 backdrop-blur-sm ${
                            isCertificationStep(index)
                              ? "border-l-[#8f5a1e] bg-white/90 border border-[#ebd6b3]"
                              : "border-l-[#b78b4a] bg-white/90 border border-[#ebd6b3]"
                          }`}
                        >
                          <CardContent className="p-3">
                            <h4 className="text-xs font-semibold text-[#10231f] mb-2 flex items-center gap-2">
                              <Award className="w-4 h-4 text-[#8f5a1e]" />
                              {isCertificationStep(index) ? "Major Industry Certifications" : "Optional Certifications"}
                            </h4>
                            <div className="space-y-2">
                              {step.certifications.map((cert, certIndex) => (
                                <div
                                  key={certIndex}
                                  className={`border rounded p-2 ${
                                    isCertificationStep(index)
                                      ? "border-[#ebd6b3] bg-[#fff5e5]"
                                      : "border-[#ebd6b3] bg-[#fff8ed]"
                                  }`}
                                >
                                  <div className="flex justify-between items-start mb-1">
                                    <div>
                                      <h5 className="font-medium text-sm text-[#10231f]">{cert.name}</h5>
                                      <p className="text-xs text-[#526561]">{cert.provider}</p>
                                    </div>
                                    <div className="text-right">
                                      <Badge
                                        variant={cert.cost === "Free" ? "secondary" : "outline"}
                                        className="text-xs mb-1 bg-white/80 border-[#ebd6b3] text-[#795f39]"
                                      >
                                        {cert.cost}
                                      </Badge>
                                      <br />
                                      <Badge
                                        variant={
                                          cert.difficulty === "Beginner"
                                            ? "secondary"
                                            : cert.difficulty === "Intermediate"
                                              ? "default"
                                              : "destructive"
                                        }
                                        className="text-xs bg-white/80 border-[#ebd6b3] text-[#795f39]"
                                      >
                                        {cert.difficulty}
                                      </Badge>
                                    </div>
                                  </div>
                                  <p className="text-xs text-[#526561]">{cert.description}</p>
                                </div>
                              ))}
                            </div>
                          </CardContent>
                        </Card>
                      )}
                    </div>

                    {/* Compact Arrow */}
                    {index < roadmap.steps.length - 1 && (
                      <div className="flex justify-center py-2">
                        <ArrowDown className="w-5 h-5 text-[#9aa7a2]" />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Resource Panel - Fixed width with proper constraints */}
          {selectedStepData && (
            <div className="w-96 flex-shrink-0 border-l border-[#dfe6dd]">
              <ResourcePanel step={selectedStepData} onClose={() => setSelectedStep(null)} />
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
