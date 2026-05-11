"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Loader2, Target, FileText, CheckCircle, AlertCircle, Upload } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface CreateRoadmapFormProps {
  user: any
  onRoadmapCreated: (roadmap: any) => void
  onCancel: () => void
}

export function CreateRoadmapForm({ user, onRoadmapCreated, onCancel }: CreateRoadmapFormProps) {
  const { toast } = useToast()

  const [step, setStep] = useState<"details" | "description" | "review">("details")
  const [formData, setFormData] = useState({
    role: "",
    company: "",
    experienceLevel: "mid-level",
    currentSkills: "",
    resumeText: "",
    description: "",
  })
  const [resumeFile, setResumeFile] = useState<{ name: string; type: string; data: string } | null>(null)
  const [loading, setLoading] = useState(false)
  const [showLongWaitMessage, setShowLongWaitMessage] = useState(false)
  const [elapsedSeconds, setElapsedSeconds] = useState(0)
  const [errors, setErrors] = useState<Record<string, string>>({})

  useEffect(() => {
    if (!loading) {
      setShowLongWaitMessage(false)
      setElapsedSeconds(0)
      return
    }

    const longWaitTimer = window.setTimeout(() => setShowLongWaitMessage(true), 20000)
    const elapsedTimer = window.setInterval(() => setElapsedSeconds((seconds) => seconds + 1), 1000)

    return () => {
      window.clearTimeout(longWaitTimer)
      window.clearInterval(elapsedTimer)
    }
  }, [loading])

  const validateStep1 = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.role.trim()) {
      newErrors.role = "Role is required"
    }
    if (!formData.company.trim()) {
      newErrors.company = "Company is required"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const validateStep2 = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.description.trim()) {
      newErrors.description = "Job description is required"
    } else if (formData.description.trim().length < 20) {
      newErrors.description = "Job description must be at least 20 characters"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const nextFromDetails = () => {
    if (validateStep1()) {
      setStep("description")
    } else {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields",
        variant: "destructive",
      })
    }
  }

  const handleResumeFile = async (file?: File) => {
    if (!file) {
      setResumeFile(null)
      return
    }

    if (file.size > 5 * 1024 * 1024) {
      toast({
        title: "Resume Too Large",
        description: "Please upload a resume under 5 MB.",
        variant: "destructive",
      })
      return
    }

    const reader = new FileReader()
    reader.onload = () => {
      const result = typeof reader.result === "string" ? reader.result : ""
      const base64 = result.includes(",") ? result.split(",")[1] : result
      const inferredType =
        file.type ||
        (file.name.endsWith(".pdf")
          ? "application/pdf"
          : file.name.endsWith(".docx")
            ? "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
            : "text/plain")

      setResumeFile({
        name: file.name,
        type: inferredType,
        data: base64,
      })
    }
    reader.onerror = () => {
      toast({
        title: "Resume Upload Failed",
        description: "Could not read the selected resume file.",
        variant: "destructive",
      })
    }
    reader.readAsDataURL(file)

    if (file.type.startsWith("text/") || file.name.endsWith(".txt") || file.name.endsWith(".md")) {
      const textReader = new FileReader()
      textReader.onload = () => {
        const text = typeof textReader.result === "string" ? textReader.result : ""
        setFormData((p) => ({ ...p, resumeText: text.slice(0, 12000) }))
      }
      textReader.readAsText(file)
    }
  }

  const nextFromDescription = () => {
    if (validateStep2()) {
      setStep("review")
    } else {
      toast({
        title: "Job Description Required",
        description: "Please add a detailed job description",
        variant: "destructive",
      })
    }
  }

  const createRoadmap = async () => {
    if (!user?.id) {
      toast({
        title: "Authentication Error",
        description: "No user found. Please refresh and try again.",
        variant: "destructive",
      })
      return
    }

    if (!formData.role.trim() || !formData.company.trim() || !formData.description.trim()) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields",
        variant: "destructive",
      })
      return
    }

    setLoading(true)

    try {
      const requestBody = {
        userId: user.id,
        title: `${formData.role} at ${formData.company} Roadmap`,
        company: formData.company.trim(),
        role: formData.role.trim(),
        jobDescription: formData.description.trim(),
        experienceLevel: formData.experienceLevel.trim() || "mid-level",
        currentSkills: formData.currentSkills.trim(),
        resumeText: formData.resumeText.trim(),
        resumeFile,
        careerGoals: `I want to become a ${formData.role} at ${formData.company}. I need to develop the skills mentioned in the job description and build a portfolio that demonstrates my capabilities for this specific role.`,
      }

      const response = await fetch("/api/generate-roadmap", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(requestBody),
      })

      if (!response.ok) {
        const errorText = await response.text()
        let errorData
        try {
          errorData = JSON.parse(errorText)
        } catch {
          errorData = { error: "Server Error", details: errorText }
        }
        throw new Error(errorData.details || errorData.error || `HTTP ${response.status}`)
      }

      const data = await response.json()

      toast({
        title: "Roadmap Created",
        description: "Your personalized learning roadmap is ready.",
      })

      onRoadmapCreated(data)
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Unknown error occurred"
      toast({
        title: "Creation Failed",
        description: errorMessage,
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#071311]/60 p-4 backdrop-blur-sm">
      <Card className="max-h-[92vh] w-full max-w-3xl overflow-y-auto border-[#dfe6dd] bg-[#fbfcf9] shadow-[0_28px_110px_rgba(0,0,0,0.24)]">
        <Tabs value={step}>
          <CardHeader className="border-b border-[#dfe6dd] bg-white/80">
            <CardTitle className="flex items-center gap-3 text-xl text-[#14201f]">
              <span className="flex h-9 w-9 items-center justify-center rounded-md bg-[#e7f2ed]">
                <Target className="w-5 h-5 text-[#197568]" />
              </span>
              Create job roadmap
            </CardTitle>

            {/* Progress indicator */}
            <div className="mt-5 grid grid-cols-3 gap-2">
                {["details", "description", "review"].map((stepName, index) => (
                  <div
                    key={stepName}
                    className={`h-1.5 rounded-full transition-colors ${
                      ["details", "description", "review"].indexOf(step) >= index ? "bg-[#197568]" : "bg-[#dfe6dd]"
                    }`}
                  />
                ))}
            </div>
          </CardHeader>

          {/* Step 1: Job Details */}
          <TabsContent value="details">
            <CardContent className="space-y-5 p-6">
              <div>
                <label className="text-sm font-medium text-[#334844] block mb-2">Target Role *</label>
                <Input
                  placeholder="e.g. AI Engineer, Data Scientist, Frontend Developer"
                  value={formData.role}
                  disabled={loading}
                  onChange={(e) => {
                    setFormData((p) => ({ ...p, role: e.target.value }))
                    if (errors.role) setErrors((p) => ({ ...p, role: "" }))
                  }}
                  className={`border-[#cfd9d3] bg-white text-[#14201f] placeholder:text-[#8a9a95] ${
                    errors.role ? "border-red-500" : ""
                  }`}
                />
                {errors.role && (
                  <p className="text-red-600 text-sm mt-1 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    {errors.role}
                  </p>
                )}
              </div>
              <div>
                <label className="text-sm font-medium text-[#334844] block mb-2">Company *</label>
                <Input
                  placeholder="e.g. Google, Microsoft, Spotify"
                  value={formData.company}
                  disabled={loading}
                  onChange={(e) => {
                    setFormData((p) => ({ ...p, company: e.target.value }))
                    if (errors.company) setErrors((p) => ({ ...p, company: "" }))
                  }}
                  className={`border-[#cfd9d3] bg-white text-[#14201f] placeholder:text-[#8a9a95] ${
                    errors.company ? "border-red-500" : ""
                  }`}
                />
                {errors.company && (
                  <p className="text-red-600 text-sm mt-1 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    {errors.company}
                  </p>
                )}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-[#334844] block mb-2">Experience Level</label>
                  <Select
                    value={formData.experienceLevel}
                    disabled={loading}
                    onValueChange={(value) => setFormData((p) => ({ ...p, experienceLevel: value }))}
                  >
                    <SelectTrigger className="border-[#cfd9d3] bg-white text-[#14201f]">
                      <SelectValue placeholder="Select experience level" />
                    </SelectTrigger>
                    <SelectContent className="border-[#cfd9d3] bg-white text-[#14201f]">
                      <SelectItem value="beginner">Beginner</SelectItem>
                      <SelectItem value="mid-level">Mid-level</SelectItem>
                      <SelectItem value="expert">Expert</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-sm font-medium text-[#334844] block mb-2">Current Skills</label>
                  <Input
                    placeholder="e.g. React, Python, SQL"
                    value={formData.currentSkills}
                    disabled={loading}
                    onChange={(e) => setFormData((p) => ({ ...p, currentSkills: e.target.value }))}
                    className="border-[#cfd9d3] bg-white text-[#14201f] placeholder:text-[#8a9a95]"
                  />
                </div>
              </div>
              <div className="rounded-md border border-[#dfe6dd] bg-white/70 p-4 space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <label className="text-sm font-medium text-[#334844] flex items-center gap-2">
                      <Upload className="w-4 h-4 text-[#197568]" />
                      Resume Context Optional
                    </label>
                    <p className="text-xs text-[#61746f] mt-1">
                      Upload a resume or paste resume notes to personalize gaps, projects, and milestones.
                    </p>
                  </div>
                </div>
                <Input
                  type="file"
                  accept=".pdf,.doc,.docx,.txt,.md,text/plain,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                  disabled={loading}
                  onChange={(e) => handleResumeFile(e.target.files?.[0])}
                  className="border-[#cfd9d3] bg-white text-[#526561] file:text-[#14201f]"
                />
                {resumeFile && <p className="text-xs text-[#197568]">Selected: {resumeFile.name}</p>}
                <Textarea
                  rows={4}
                  value={formData.resumeText}
                  disabled={loading}
                  onChange={(e) => setFormData((p) => ({ ...p, resumeText: e.target.value }))}
                  placeholder="Optional: paste resume summary, experience, education, projects, or skills here."
                  className="border-[#cfd9d3] bg-white text-[#14201f] placeholder:text-[#8a9a95]"
                />
              </div>
              <div className="flex justify-between gap-2 pt-4">
                <Button
                  variant="outline"
                  onClick={onCancel}
                  disabled={loading}
                  className="border-[#cfd9d3] bg-white text-[#223532] hover:bg-[#f7f8f4]"
                >
                  Cancel
                </Button>
                <Button onClick={nextFromDetails} className="blud-action">
                  Next
                </Button>
              </div>
            </CardContent>
          </TabsContent>

          {/* Step 2: Job Description */}
          <TabsContent value="description">
            <CardContent className="space-y-5 p-6">
              <div>
                <label className="text-sm font-medium text-[#334844] block mb-2 flex items-center gap-2">
                  <FileText className="w-4 h-4" />
                  Paste Job Description *
                </label>
                <Textarea
                  rows={8}
                  value={formData.description}
                  disabled={loading}
                  onChange={(e) => {
                    setFormData((p) => ({ ...p, description: e.target.value }))
                    if (errors.description) setErrors((p) => ({ ...p, description: "" }))
                  }}
                  placeholder="Paste the complete job description here so the AI can create a tailored roadmap based on the specific requirements..."
                  className={`border-[#cfd9d3] bg-white text-[#14201f] placeholder:text-[#8a9a95] ${
                    errors.description ? "border-red-500" : ""
                  }`}
                />
                <div className="flex justify-between items-center mt-1">
                  <p className="text-xs text-[#61746f]">{formData.description.length} characters</p>
                  {errors.description && (
                    <p className="text-red-600 text-sm flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" />
                      {errors.description}
                    </p>
                  )}
                </div>
              </div>
              <div className="flex justify-between pt-4">
                <Button
                  variant="outline"
                  onClick={() => setStep("details")}
                  disabled={loading}
                  className="border-[#cfd9d3] bg-white text-[#223532] hover:bg-[#f7f8f4]"
                >
                  ← Back
                </Button>
                <Button onClick={nextFromDescription} className="blud-action">
                  Next
                </Button>
              </div>
            </CardContent>
          </TabsContent>

          {/* Step 3: Review & Create */}
          <TabsContent value="review">
            <CardContent className="space-y-6 p-6">
              <div className="space-y-4">
                <h4 className="text-[#14201f] font-medium text-lg">Summary</h4>
                <p className="text-[#526561]">
                  You're creating a roadmap for a <strong>{formData.role}</strong> role at{" "}
                  <strong>{formData.company}</strong>.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                  <div className="p-3 bg-white rounded-md border border-[#dfe6dd]">
                    <p className="text-xs text-[#61746f]">Experience</p>
                    <p className="text-sm text-[#14201f] capitalize">{formData.experienceLevel}</p>
                  </div>
                  <div className="p-3 bg-white rounded-md border border-[#dfe6dd]">
                    <p className="text-xs text-[#61746f]">Resume</p>
                    <p className="text-sm text-[#14201f]">{resumeFile || formData.resumeText.trim() ? "Included" : "Not included"}</p>
                  </div>
                  <div className="p-3 bg-white rounded-md border border-[#dfe6dd]">
                    <p className="text-xs text-[#61746f]">Current Skills</p>
                    <p className="text-sm text-[#14201f] truncate">{formData.currentSkills || "Not specified"}</p>
                  </div>
                </div>

                {formData.description && (
                  <div className="p-4 bg-white rounded-md border border-[#dfe6dd]">
                    <h5 className="text-[#334844] font-medium mb-2">About The Role</h5>
                    <div className="max-h-40 overflow-y-auto">
                      <p className="text-xs text-[#61746f] whitespace-pre-wrap leading-relaxed">
                        {formData.description}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              <div className="space-y-3">
                <h5 className="text-[#14201f] font-medium">Your roadmap will include:</h5>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    "Job-specific learning phases",
                    "Deduped resources with source metadata",
                    "Project ideas and deliverables",
                    "Interview prep tied to the job post",
                  ].map((feature) => (
                    <div key={feature} className="flex items-center gap-2 p-2 bg-white rounded-md border border-[#dfe6dd]">
                      <CheckCircle className="w-4 h-4 text-[#197568] flex-shrink-0" />
                      <span className="text-[#526561] text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex justify-between pt-4">
                <Button
                  variant="outline"
                  onClick={() => setStep("description")}
                  disabled={loading}
                  className="border-[#cfd9d3] bg-white text-[#223532] hover:bg-[#f7f8f4]"
                >
                  ← Back
                </Button>
                <Button
                  onClick={createRoadmap}
                  disabled={loading}
                  className="blud-action disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Curating Resources...
                    </>
                  ) : (
                    "Create Roadmap"
                  )}
                </Button>
              </div>
              {loading && (
                <div className="rounded-md border border-[#cfe2d8] bg-[#eef8f3] p-4">
                  <div className="flex items-start gap-3">
                    <Loader2 className="w-5 h-5 text-[#197568] animate-spin mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-[#14201f]">
                        Building your roadmap{elapsedSeconds > 0 ? ` (${elapsedSeconds}s)` : ""}
                      </p>
                      <p className="text-xs text-[#526561] mt-1">
                        We are analyzing the job post, optional resume context, skills, resources, and project ideas.
                      </p>
                      {showLongWaitMessage && (
                        <p className="text-xs text-[#334844] mt-3">
                          Sit back and relax. This can take a while when resume parsing or live resource curation is active,
                          usually around 2-5 minutes on slower model responses.
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </TabsContent>
        </Tabs>
      </Card>
    </div>
  )
}

export default CreateRoadmapForm
