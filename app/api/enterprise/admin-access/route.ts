import { NextResponse, type NextRequest } from "next/server"
import { createClient } from "@supabase/supabase-js"

type AdminConsolePayload = {
  metrics: Array<{ label: string; value: string }>
  organizations: Array<{ kind: "University" | "Company"; name: string; status: string }>
  objects: Array<{ type: string; title: string; owner: string }>
  capabilities: Array<{ title: string; description: string }>
}

const adminConsolePayload: AdminConsolePayload = {
  metrics: [
    { label: "Tenants", value: "12" },
    { label: "Templates", value: "38" },
    { label: "Exam Attempts", value: "91" },
  ],
  organizations: [
    { kind: "University", name: "Northeastern Career Services", status: "active" },
    { kind: "University", name: "Boston Graduate School", status: "draft" },
    { kind: "Company", name: "Federato Hiring Portal", status: "active" },
    { kind: "Company", name: "AI Product Lab", status: "paused" },
  ],
  objects: [
    { type: "Resume Template", title: "Engineering Internship Resume", owner: "University admin owned" },
    { type: "Resume Template", title: "MBA Consulting Resume", owner: "University admin owned" },
    { type: "Proctored Exam", title: "Forward Deployed ML Exam", owner: "Company admin owned" },
    { type: "Proctored Exam", title: "Product Analytics Case", owner: "Company admin owned" },
  ],
  capabilities: [
    {
      title: "Tenant control",
      description: "Create universities and companies, assign admins, configure subscription status, and verify domains.",
    },
    {
      title: "Resume templates",
      description: "Approve university-specific templates and track how students use them across cohorts.",
    },
    {
      title: "Exam governance",
      description: "Control proctored exam rules, pass thresholds, attempt limits, and integrity review statuses.",
    },
  ],
}

const defaultSuperAdminEmails = ["abhishek@bludai.app"]

function getAllowedEmails() {
  const raw = process.env.BLUD_SUPER_ADMIN_EMAILS || process.env.SUPER_ADMIN_EMAILS || ""
  const envEmails = raw
    .split(",")
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean)
  return Array.from(new Set([...defaultSuperAdminEmails, ...envEmails]))
}

function getBearerToken(request: NextRequest) {
  const authorization = request.headers.get("authorization")
  const match = authorization?.match(/^Bearer\s+(.+)$/i)
  return match?.[1]?.trim() || null
}

export async function GET(request: NextRequest) {
  const token = getBearerToken(request)

  if (!token) {
    return NextResponse.json({ allowed: false, reason: "Authentication required" }, { status: 401 })
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  if (!supabaseUrl || !supabaseAnonKey) {
    return NextResponse.json({ allowed: false, reason: "Supabase is not configured" }, { status: 503 })
  }

  const allowedEmails = getAllowedEmails()
  if (allowedEmails.length === 0) {
    return NextResponse.json({ allowed: false, reason: "Super admin allowlist is not configured" }, { status: 403 })
  }

  const supabase = createClient(supabaseUrl, supabaseAnonKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  })

  const { data, error } = await supabase.auth.getUser(token)
  const userEmail = data.user?.email?.toLowerCase()

  if (error || !userEmail || !allowedEmails.includes(userEmail)) {
    return NextResponse.json({ allowed: false, reason: "Not authorized" }, { status: 403 })
  }

  return NextResponse.json({
    allowed: true,
    userEmail,
    console: adminConsolePayload,
  })
}
