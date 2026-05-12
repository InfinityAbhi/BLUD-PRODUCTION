import {
  Building2,
  ClipboardCheck,
  FileCheck2,
  GraduationCap,
  Landmark,
  ShieldCheck,
  UsersRound,
} from "lucide-react"

export type OrganizationKind = "university" | "company"

export type PlatformRole = "owner" | "super_admin" | "managing_admin" | "user"

export type OrganizationRole =
  | "university_admin"
  | "company_admin"
  | "mentor"
  | "recruiter"
  | "student"
  | "candidate"

export type EnterpriseModule = {
  title: string
  eyebrow: string
  description: string
  href: string
  icon: typeof GraduationCap
  metrics: Array<{
    label: string
    value: string
  }>
}

export const enterpriseModules: EnterpriseModule[] = [
  {
    title: "University Enterprise",
    eyebrow: "Institution subscriptions",
    description:
      "Universities control access by email domain, manage approved resume templates, and let students generate resumes in the university format.",
    href: "/enterprise/university",
    icon: GraduationCap,
    metrics: [
      { label: "Admin level", value: "University" },
      { label: "User access", value: "Student email" },
      { label: "Output", value: "Template resume" },
    ],
  },
  {
    title: "Company Enterprise",
    eyebrow: "Hiring filters",
    description:
      "Companies publish job tracks with roadmap requirements, proctored exams, passing thresholds, and filtered candidate pipelines.",
    href: "/enterprise/company",
    icon: Building2,
    metrics: [
      { label: "Admin level", value: "Company" },
      { label: "Gate", value: "Proctored exam" },
      { label: "Threshold", value: "90%+" },
    ],
  },
]

export const enterpriseRoles = [
  {
    title: "Platform Owners",
    badge: "BLUD team",
    description: "Super admins and managing admins control tenants, subscriptions, global policy, and enterprise reporting.",
    icon: ShieldCheck,
  },
  {
    title: "Organization Admins",
    badge: "University or company",
    description: "Institution admins manage templates, jobs, exams, members, and organization-specific workflows.",
    icon: Landmark,
  },
  {
    title: "Students and Candidates",
    badge: "End users",
    description: "Students use university templates. Candidates apply to company tracks and complete roadmap or exam gates.",
    icon: UsersRound,
  },
]

export const universityWorkflow = [
  {
    title: "Domain and subscription setup",
    description: "A platform admin provisions the university, verifies allowed domains, and assigns university admins.",
  },
  {
    title: "Template management",
    description: "University admins create approved resume templates with sections, tone, formatting, and required fields.",
  },
  {
    title: "Student resume generation",
    description: "Students upload or paste a resume and receive a version aligned to the university template.",
  },
  {
    title: "Review and export",
    description: "Students can review generated sections, make edits, and export the resume for applications.",
  },
]

export const companyWorkflow = [
  {
    title: "Company job track",
    description: "Company admins create a job portal entry with role criteria, roadmap requirements, and application rules.",
  },
  {
    title: "Roadmap completion",
    description: "Applicants complete the required roadmap or submit proof of relevant milestones before the exam gate.",
  },
  {
    title: "Proctored exam",
    description: "Candidates sit for a timed, monitored exam with identity checks and configurable proctoring rules.",
  },
  {
    title: "Filtered shortlist",
    description: "Candidates above the passing threshold move forward automatically for recruiter review.",
  },
]

export const adminCapabilities = [
  {
    title: "Tenant control",
    description: "Create universities and companies, assign admins, configure subscription status, and verify domains.",
    icon: Landmark,
  },
  {
    title: "Resume templates",
    description: "Approve university-specific templates and track how students use them across cohorts.",
    icon: FileCheck2,
  },
  {
    title: "Exam governance",
    description: "Control proctored exam rules, pass thresholds, attempt limits, and integrity review statuses.",
    icon: ClipboardCheck,
  },
]

