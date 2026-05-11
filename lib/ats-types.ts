export const ATS_RESULT_STORAGE_KEY = "blud:ats:last-result"

export interface AtsKeywordItem {
  keyword: string
  importance?: "high" | "medium" | "low"
  evidence?: string
  whyItMatters?: string
  suggestedPlacement?: string
}

export interface AtsAnalysis {
  provider: string
  model: string
  atsScore: number
  matchLevel: "low" | "moderate" | "strong" | "excellent" | string
  summary: string
  keywordAnalysis: {
    matched: AtsKeywordItem[]
    missing: AtsKeywordItem[]
    weak: AtsKeywordItem[]
  }
  strengths: Array<{
    title: string
    evidence: string
    whyItMatters: string
  }>
  weakPoints: Array<{
    title: string
    issue: string
    fix: string
  }>
  changeRecommendations: Array<{
    section: string
    priority: "high" | "medium" | "low"
    currentIssue: string
    suggestedRewrite: string
    keywordsToAdd: string[]
  }>
  rewrittenBullets: Array<{
    targetSection: string
    after: string
    keywords: string[]
  }>
  atsChecks: Array<{
    label: string
    status: "pass" | "needs-work" | "missing"
    note: string
  }>
  recruiterNotes: string[]
  nextSteps: string[]
  warnings?: string[]
}

export interface AtsResultPayload {
  analysis: AtsAnalysis
  role: string
  company: string
  jobDescription: string
  resumeFileName?: string
  extractedResumeText: string
  createdAt: string
}
