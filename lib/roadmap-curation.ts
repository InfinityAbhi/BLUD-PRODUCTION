export type ResourceType = "video" | "article" | "project" | "certification"
export type PhaseId =
  | "profile"
  | "requirements"
  | "foundations"
  | "tools"
  | "portfolio"
  | "specialization"
  | "interview"

export interface RoadmapInput {
  title: string
  company: string
  role: string
  jobDescription: string
  experienceLevel?: string
  currentSkills?: string
  careerGoals?: string
  resumeText?: string
  resumeProfile?: string
}

export interface CuratedResource {
  title: string
  type: ResourceType
  description: string
  url: string
  source?: string
  phase?: PhaseId
  skills?: string[]
  level?: "beginner" | "intermediate" | "advanced" | "all"
  cost?: "free" | "free-to-audit" | "paid" | "mixed"
  estimatedTime?: string
  reason?: string
  authorityScore?: number
}

export interface PhasePlan {
  id: PhaseId
  phase: string
  duration: string
  description: string
  skills: string[]
  milestones: string[]
  projectIdeas: ProjectIdea[]
  resources: CuratedResource[]
}

export interface ProjectIdea {
  title: string
  description: string
  difficulty: "beginner" | "intermediate" | "advanced"
  deliverables: string[]
  skills: string[]
}

export interface CurationResult {
  targetSkills: string[]
  phases: PhasePlan[]
  resources: CuratedResource[]
  provider: string
  warnings: string[]
}

const PHASE_BLUEPRINTS: Array<Omit<PhasePlan, "skills" | "milestones" | "projectIdeas" | "resources">> = [
  {
    id: "profile",
    phase: "Candidate Profile and Goal Alignment",
    duration: "1-2 weeks",
    description: "Map the candidate's current resume, experience level, and target job into a clear learning plan.",
  },
  {
    id: "requirements",
    phase: "Role Requirements and Skill Gap",
    duration: "1 week",
    description: "Translate the job post into must-have skills, proof gaps, and company-specific expectations.",
  },
  {
    id: "foundations",
    phase: "Core Skill Foundation",
    duration: "3-5 weeks",
    description: "Build the required fundamentals with official docs, guided courses, and focused practice.",
  },
  {
    id: "tools",
    phase: "Tools, Workflow, and Production Practice",
    duration: "2-4 weeks",
    description: "Practice the tools, deployment habits, testing workflow, and collaboration style required by the role.",
  },
  {
    id: "portfolio",
    phase: "Portfolio Project Buildout",
    duration: "4-6 weeks",
    description: "Build job-relevant projects that prove the strongest requirements from the posting.",
  },
  {
    id: "specialization",
    phase: "Advanced Specialization and Differentiation",
    duration: "2-4 weeks",
    description: "Add deeper specialization, measurable outcomes, and polish that makes the candidate stand out.",
  },
  {
    id: "interview",
    phase: "Interview and Application Readiness",
    duration: "2-3 weeks",
    description: "Package the portfolio, practice role-specific interviews, and prepare company-focused outreach.",
  },
]

const SKILL_ALIASES: Array<{ skill: string; aliases: string[] }> = [
  { skill: "JavaScript", aliases: ["javascript", "js", "ecmascript"] },
  { skill: "TypeScript", aliases: ["typescript", "ts"] },
  { skill: "React", aliases: ["react", "react.js", "reactjs", "jsx"] },
  { skill: "Next.js", aliases: ["next.js", "nextjs", "next app router", "app router"] },
  { skill: "Node.js", aliases: ["node.js", "nodejs", "node "] },
  { skill: "Python", aliases: ["python", "django", "flask", "fastapi"] },
  { skill: "SQL", aliases: ["sql", "postgres", "postgresql", "mysql", "database"] },
  { skill: "Supabase", aliases: ["supabase", "postgrest", "row level security", "rls"] },
  { skill: "Vercel", aliases: ["vercel", "serverless", "edge functions"] },
  { skill: "AWS", aliases: ["aws", "amazon web services", "lambda", "ec2", "s3"] },
  { skill: "Google Cloud", aliases: ["gcp", "google cloud", "vertex ai", "cloud run"] },
  { skill: "Azure", aliases: ["azure", "microsoft cloud"] },
  { skill: "Docker", aliases: ["docker", "containers", "containerization"] },
  { skill: "Kubernetes", aliases: ["kubernetes", "k8s"] },
  { skill: "Testing", aliases: ["testing", "unit test", "integration test", "jest", "playwright", "cypress"] },
  { skill: "System Design", aliases: ["system design", "distributed systems", "scalability", "architecture"] },
  { skill: "Machine Learning", aliases: ["machine learning", "ml", "models", "scikit", "sklearn"] },
  { skill: "Deep Learning", aliases: ["deep learning", "neural network", "pytorch", "tensorflow"] },
  { skill: "Generative AI", aliases: ["generative ai", "llm", "large language model", "rag", "prompt engineering"] },
  { skill: "Data Analysis", aliases: ["data analysis", "analytics", "pandas", "numpy", "excel"] },
  { skill: "Data Visualization", aliases: ["visualization", "tableau", "power bi", "matplotlib", "dashboards"] },
  { skill: "MLOps", aliases: ["mlops", "model deployment", "model monitoring", "mlflow"] },
  { skill: "Product Management", aliases: ["product management", "roadmap", "prioritization", "user stories"] },
  { skill: "UX Research", aliases: ["ux research", "user research", "usability", "figma"] },
  { skill: "Cybersecurity", aliases: ["security", "cybersecurity", "owasp", "threat modeling"] },
  { skill: "DevOps", aliases: ["devops", "ci/cd", "github actions", "terraform"] },
  { skill: "APIs", aliases: ["api", "rest", "graphql", "webhook"] },
  { skill: "Git", aliases: ["git", "github", "version control"] },
  { skill: "Communication", aliases: ["communication", "stakeholder", "cross-functional", "presentation"] },
]

const TRUSTED_RESOURCES: CuratedResource[] = [
  {
    title: "MDN Learn Web Development",
    type: "article",
    description: "Structured, free web development curriculum from Mozilla covering HTML, CSS, JavaScript, and browser fundamentals.",
    url: "https://developer.mozilla.org/en-US/docs/Learn",
    source: "MDN",
    skills: ["JavaScript", "APIs"],
    phase: "foundations",
    level: "beginner",
    cost: "free",
    estimatedTime: "2-6 weeks",
    authorityScore: 10,
  },
  {
    title: "JavaScript.info",
    type: "article",
    description: "Deep JavaScript reference and tutorial with modern language features and browser APIs.",
    url: "https://javascript.info/",
    source: "JavaScript.info",
    skills: ["JavaScript"],
    phase: "foundations",
    level: "all",
    cost: "free",
    estimatedTime: "2-4 weeks",
    authorityScore: 9,
  },
  {
    title: "TypeScript Handbook",
    type: "article",
    description: "Official TypeScript documentation for type system fundamentals and application patterns.",
    url: "https://www.typescriptlang.org/docs/handbook/intro.html",
    source: "TypeScript",
    skills: ["TypeScript"],
    phase: "foundations",
    level: "intermediate",
    cost: "free",
    estimatedTime: "1-2 weeks",
    authorityScore: 10,
  },
  {
    title: "React Learn",
    type: "article",
    description: "Official React learning path covering components, hooks, state, effects, and application structure.",
    url: "https://react.dev/learn",
    source: "React",
    skills: ["React", "JavaScript"],
    phase: "foundations",
    level: "beginner",
    cost: "free",
    estimatedTime: "1-3 weeks",
    authorityScore: 10,
  },
  {
    title: "Next.js Learn",
    type: "article",
    description: "Official interactive Next.js course covering App Router, routing, data fetching, and deployment basics.",
    url: "https://nextjs.org/learn",
    source: "Vercel",
    skills: ["Next.js", "React", "Vercel"],
    phase: "portfolio",
    level: "intermediate",
    cost: "free",
    estimatedTime: "1-2 weeks",
    authorityScore: 10,
  },
  {
    title: "Full Stack Open",
    type: "project",
    description: "Project-heavy full-stack curriculum using React, Node.js, TypeScript, testing, GraphQL, and CI/CD.",
    url: "https://fullstackopen.com/en/",
    source: "University of Helsinki",
    skills: ["React", "Node.js", "TypeScript", "Testing", "APIs"],
    phase: "portfolio",
    level: "intermediate",
    cost: "free",
    estimatedTime: "6-12 weeks",
    authorityScore: 9,
  },
  {
    title: "The Odin Project",
    type: "project",
    description: "Free project-based full-stack web curriculum with portfolio assignments and Git practice.",
    url: "https://www.theodinproject.com/",
    source: "The Odin Project",
    skills: ["JavaScript", "React", "Node.js", "Git"],
    phase: "portfolio",
    level: "beginner",
    cost: "free",
    estimatedTime: "8-16 weeks",
    authorityScore: 8,
  },
  {
    title: "Node.js Guides",
    type: "article",
    description: "Official Node.js guides for backend JavaScript, package management, debugging, and deployment.",
    url: "https://nodejs.org/en/learn",
    source: "Node.js",
    skills: ["Node.js", "APIs"],
    phase: "foundations",
    level: "intermediate",
    cost: "free",
    estimatedTime: "1-2 weeks",
    authorityScore: 10,
  },
  {
    title: "SQLBolt",
    type: "article",
    description: "Interactive SQL lessons for querying, joins, filtering, aggregation, and relational data basics.",
    url: "https://sqlbolt.com/",
    source: "SQLBolt",
    skills: ["SQL", "Data Analysis"],
    phase: "foundations",
    level: "beginner",
    cost: "free",
    estimatedTime: "1 week",
    authorityScore: 8,
  },
  {
    title: "PostgreSQL Tutorial",
    type: "article",
    description: "Practical PostgreSQL tutorials for SQL querying, schema design, indexes, and data operations.",
    url: "https://www.postgresqltutorial.com/",
    source: "PostgreSQL Tutorial",
    skills: ["SQL", "Supabase"],
    phase: "foundations",
    level: "beginner",
    cost: "free",
    estimatedTime: "1-3 weeks",
    authorityScore: 8,
  },
  {
    title: "Supabase Docs",
    type: "article",
    description: "Official Supabase documentation for auth, database APIs, storage, edge functions, and RLS.",
    url: "https://supabase.com/docs",
    source: "Supabase",
    skills: ["Supabase", "SQL", "APIs"],
    phase: "portfolio",
    level: "intermediate",
    cost: "free",
    estimatedTime: "1-3 weeks",
    authorityScore: 10,
  },
  {
    title: "Vercel Docs",
    type: "article",
    description: "Official Vercel documentation for Next.js deployments, environment variables, functions, and observability.",
    url: "https://vercel.com/docs",
    source: "Vercel",
    skills: ["Vercel", "Next.js", "DevOps"],
    phase: "portfolio",
    level: "intermediate",
    cost: "free",
    estimatedTime: "1 week",
    authorityScore: 10,
  },
  {
    title: "Google Machine Learning Crash Course",
    type: "article",
    description: "Google's free course on ML concepts, loss, classification, embeddings, and production-aware modeling.",
    url: "https://developers.google.com/machine-learning/crash-course",
    source: "Google Developers",
    skills: ["Machine Learning", "Data Analysis"],
    phase: "foundations",
    level: "beginner",
    cost: "free",
    estimatedTime: "2-4 weeks",
    authorityScore: 10,
  },
  {
    title: "Kaggle Learn",
    type: "article",
    description: "Short hands-on courses for Python, pandas, SQL, machine learning, feature engineering, and visualization.",
    url: "https://www.kaggle.com/learn",
    source: "Kaggle",
    skills: ["Python", "SQL", "Machine Learning", "Data Analysis", "Data Visualization"],
    phase: "foundations",
    level: "beginner",
    cost: "free",
    estimatedTime: "1-4 weeks",
    authorityScore: 9,
  },
  {
    title: "Pandas User Guide",
    type: "article",
    description: "Official pandas guide for cleaning, transforming, aggregating, and analyzing tabular data.",
    url: "https://pandas.pydata.org/docs/user_guide/index.html",
    source: "pandas",
    skills: ["Python", "Data Analysis"],
    phase: "foundations",
    level: "intermediate",
    cost: "free",
    estimatedTime: "1-3 weeks",
    authorityScore: 10,
  },
  {
    title: "scikit-learn Tutorials",
    type: "article",
    description: "Official scikit-learn tutorials for supervised learning, preprocessing, model evaluation, and pipelines.",
    url: "https://scikit-learn.org/stable/tutorial/index.html",
    source: "scikit-learn",
    skills: ["Python", "Machine Learning"],
    phase: "foundations",
    level: "intermediate",
    cost: "free",
    estimatedTime: "2-4 weeks",
    authorityScore: 10,
  },
  {
    title: "Hugging Face NLP Course",
    type: "article",
    description: "Free transformer and NLP course covering tokenizers, models, fine-tuning, datasets, and inference.",
    url: "https://huggingface.co/learn/nlp-course/chapter1/1",
    source: "Hugging Face",
    skills: ["Generative AI", "Deep Learning", "Machine Learning", "Python"],
    phase: "portfolio",
    level: "intermediate",
    cost: "free",
    estimatedTime: "2-5 weeks",
    authorityScore: 10,
  },
  {
    title: "Made With ML",
    type: "project",
    description: "Production machine learning curriculum covering data, modeling, testing, deployment, monitoring, and MLOps.",
    url: "https://madewithml.com/",
    source: "Made With ML",
    skills: ["Machine Learning", "MLOps", "Python", "Testing"],
    phase: "portfolio",
    level: "intermediate",
    cost: "free",
    estimatedTime: "4-8 weeks",
    authorityScore: 9,
  },
  {
    title: "MLOps Zoomcamp",
    type: "project",
    description: "Free project-based MLOps course covering experiment tracking, orchestration, deployment, monitoring, and best practices.",
    url: "https://github.com/DataTalksClub/mlops-zoomcamp",
    source: "DataTalks.Club",
    skills: ["MLOps", "Machine Learning", "Python", "Docker"],
    phase: "portfolio",
    level: "intermediate",
    cost: "free",
    estimatedTime: "6-9 weeks",
    authorityScore: 9,
  },
  {
    title: "Data Engineering Zoomcamp",
    type: "project",
    description: "Hands-on data engineering course with Docker, SQL, cloud warehouses, orchestration, batch processing, and streaming.",
    url: "https://github.com/DataTalksClub/data-engineering-zoomcamp",
    source: "DataTalks.Club",
    skills: ["SQL", "Python", "Docker", "Google Cloud", "Data Analysis"],
    phase: "portfolio",
    level: "intermediate",
    cost: "free",
    estimatedTime: "6-10 weeks",
    authorityScore: 9,
  },
  {
    title: "freeCodeCamp Responsive Web Design",
    type: "certification",
    description: "Free certification path with practical HTML/CSS projects and accessibility fundamentals.",
    url: "https://www.freecodecamp.org/learn/2022/responsive-web-design/",
    source: "freeCodeCamp",
    skills: ["JavaScript"],
    phase: "foundations",
    level: "beginner",
    cost: "free",
    estimatedTime: "2-4 weeks",
    authorityScore: 8,
  },
  {
    title: "freeCodeCamp JavaScript Algorithms and Data Structures",
    type: "certification",
    description: "Free certification for JavaScript fundamentals, functional programming, algorithms, and data structures.",
    url: "https://www.freecodecamp.org/learn/javascript-algorithms-and-data-structures-v8/",
    source: "freeCodeCamp",
    skills: ["JavaScript", "System Design"],
    phase: "foundations",
    level: "beginner",
    cost: "free",
    estimatedTime: "3-6 weeks",
    authorityScore: 8,
  },
  {
    title: "AWS Skill Builder",
    type: "certification",
    description: "Official AWS training library for cloud fundamentals, developer paths, architecture, and certification prep.",
    url: "https://skillbuilder.aws/",
    source: "AWS",
    skills: ["AWS", "DevOps", "System Design"],
    phase: "foundations",
    level: "all",
    cost: "mixed",
    estimatedTime: "2-8 weeks",
    authorityScore: 10,
  },
  {
    title: "Microsoft Learn Azure",
    type: "certification",
    description: "Official Microsoft learning paths for Azure fundamentals, developer, data, and AI certifications.",
    url: "https://learn.microsoft.com/en-us/training/azure/",
    source: "Microsoft Learn",
    skills: ["Azure", "DevOps", "Machine Learning"],
    phase: "foundations",
    level: "all",
    cost: "free",
    estimatedTime: "2-8 weeks",
    authorityScore: 10,
  },
  {
    title: "Google Cloud Skills Boost",
    type: "certification",
    description: "Google Cloud training and labs for cloud fundamentals, data, AI, and application deployment.",
    url: "https://www.cloudskillsboost.google/",
    source: "Google Cloud",
    skills: ["Google Cloud", "Machine Learning", "DevOps"],
    phase: "foundations",
    level: "all",
    cost: "mixed",
    estimatedTime: "2-8 weeks",
    authorityScore: 10,
  },
  {
    title: "Docker Get Started",
    type: "article",
    description: "Official Docker guide covering images, containers, Dockerfiles, Compose, and application packaging.",
    url: "https://docs.docker.com/get-started/",
    source: "Docker",
    skills: ["Docker", "DevOps"],
    phase: "foundations",
    level: "beginner",
    cost: "free",
    estimatedTime: "1 week",
    authorityScore: 10,
  },
  {
    title: "Kubernetes Basics",
    type: "article",
    description: "Official Kubernetes tutorial for clusters, deployments, services, scaling, and rolling updates.",
    url: "https://kubernetes.io/docs/tutorials/kubernetes-basics/",
    source: "Kubernetes",
    skills: ["Kubernetes", "DevOps"],
    phase: "foundations",
    level: "intermediate",
    cost: "free",
    estimatedTime: "1-2 weeks",
    authorityScore: 10,
  },
  {
    title: "OWASP Web Security Testing Guide",
    type: "article",
    description: "Practical security testing guide for web application vulnerabilities, authentication, sessions, and APIs.",
    url: "https://owasp.org/www-project-web-security-testing-guide/",
    source: "OWASP",
    skills: ["Cybersecurity", "Testing", "APIs"],
    phase: "portfolio",
    level: "intermediate",
    cost: "free",
    estimatedTime: "2-4 weeks",
    authorityScore: 10,
  },
  {
    title: "GitHub Skills",
    type: "project",
    description: "Interactive GitHub courses for Git, pull requests, Actions, Pages, security, and collaboration workflows.",
    url: "https://skills.github.com/",
    source: "GitHub",
    skills: ["Git", "DevOps", "Testing"],
    phase: "analysis",
    level: "beginner",
    cost: "free",
    estimatedTime: "1 week",
    authorityScore: 9,
  },
  {
    title: "System Design Primer",
    type: "article",
    description: "Open-source guide to scalability, tradeoffs, system design topics, and interview preparation.",
    url: "https://github.com/donnemartin/system-design-primer",
    source: "GitHub",
    skills: ["System Design"],
    phase: "interview",
    level: "intermediate",
    cost: "free",
    estimatedTime: "2-5 weeks",
    authorityScore: 9,
  },
  {
    title: "LeetCode Explore",
    type: "project",
    description: "Structured algorithm and data structure practice tracks for technical interview preparation.",
    url: "https://leetcode.com/explore/",
    source: "LeetCode",
    skills: ["JavaScript", "Python", "System Design"],
    phase: "interview",
    level: "all",
    cost: "mixed",
    estimatedTime: "3-8 weeks",
    authorityScore: 8,
  },
  {
    title: "NeetCode Roadmap",
    type: "video",
    description: "Interview practice roadmap with curated problems and video explanations by topic.",
    url: "https://neetcode.io/roadmap",
    source: "NeetCode",
    skills: ["Python", "JavaScript", "System Design"],
    phase: "interview",
    level: "intermediate",
    cost: "mixed",
    estimatedTime: "3-8 weeks",
    authorityScore: 8,
  },
  {
    title: "Tech Interview Handbook",
    type: "article",
    description: "Concise interview preparation guide covering coding, behavioral, resume, and negotiation prep.",
    url: "https://www.techinterviewhandbook.org/",
    source: "Tech Interview Handbook",
    skills: ["Communication", "System Design"],
    phase: "interview",
    level: "all",
    cost: "free",
    estimatedTime: "1-3 weeks",
    authorityScore: 9,
  },
  {
    title: "STAR Interview Method",
    type: "article",
    description: "Structured behavioral interview method for telling concise, evidence-backed work stories.",
    url: "https://www.indeed.com/career-advice/interviewing/how-to-use-the-star-interview-response-technique",
    source: "Indeed",
    skills: ["Communication"],
    phase: "interview",
    level: "all",
    cost: "free",
    estimatedTime: "1 day",
    authorityScore: 7,
  },
  {
    title: "Portfolio Project Ideas: Build Your Own X",
    type: "project",
    description: "Open-source collection of build-from-scratch projects for interpreters, databases, tools, games, and systems.",
    url: "https://github.com/codecrafters-io/build-your-own-x",
    source: "GitHub",
    skills: ["System Design", "Python", "JavaScript", "Node.js"],
    phase: "portfolio",
    level: "advanced",
    cost: "free",
    estimatedTime: "2-8 weeks",
    authorityScore: 8,
  },
  {
    title: "RealWorld Example Apps",
    type: "project",
    description: "Reference full-stack Medium-style app implementations across frontend and backend frameworks.",
    url: "https://github.com/gothinkster/realworld",
    source: "GitHub",
    skills: ["React", "Node.js", "APIs", "Testing"],
    phase: "portfolio",
    level: "intermediate",
    cost: "free",
    estimatedTime: "2-4 weeks",
    authorityScore: 8,
  },
  {
    title: "Google Analytics Academy",
    type: "certification",
    description: "Free Google learning path for analytics fundamentals, measurement planning, and reporting concepts.",
    url: "https://analytics.google.com/analytics/academy/",
    source: "Google",
    skills: ["Data Analysis", "Data Visualization", "Product Management"],
    phase: "foundations",
    level: "beginner",
    cost: "free",
    estimatedTime: "1-2 weeks",
    authorityScore: 9,
  },
  {
    title: "Nielsen Norman Group Articles",
    type: "article",
    description: "Research-backed UX, usability, product, and design articles from Nielsen Norman Group.",
    url: "https://www.nngroup.com/articles/",
    source: "Nielsen Norman Group",
    skills: ["UX Research", "Product Management"],
    phase: "foundations",
    level: "all",
    cost: "free",
    estimatedTime: "1-3 weeks",
    authorityScore: 9,
  },
  {
    title: "Product Management Exercises",
    type: "project",
    description: "Practice product sense, execution, analytics, and strategy interview questions.",
    url: "https://www.productmanagementexercises.com/",
    source: "Product Management Exercises",
    skills: ["Product Management", "Communication", "Data Analysis"],
    phase: "interview",
    level: "intermediate",
    cost: "mixed",
    estimatedTime: "2-4 weeks",
    authorityScore: 7,
  },
]

const PHASE_RESOURCE_MIX: Record<PhaseId, ResourceType[]> = {
  profile: ["article", "project", "article", "video"],
  requirements: ["article", "article", "project", "video"],
  foundations: ["article", "article", "video", "certification", "project"],
  tools: ["article", "project", "video", "article", "certification"],
  portfolio: ["project", "project", "article", "video", "certification"],
  specialization: ["project", "article", "video", "certification", "article"],
  interview: ["article", "project", "video", "article", "certification"],
}

function cleanText(value: unknown): string {
  return typeof value === "string" ? value.trim() : ""
}

function lowerText(value: string): string {
  return value.toLowerCase()
}

function hasWord(text: string, alias: string): boolean {
  const escaped = alias.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
  return new RegExp(`(^|[^a-z0-9+#.])${escaped}([^a-z0-9+#.]|$)`, "i").test(text)
}

function uniqueStrings(values: string[]): string[] {
  const seen = new Set<string>()
  const output: string[] = []

  for (const value of values) {
    const normalized = value.trim()
    if (!normalized) continue
    const key = normalized.toLowerCase()
    if (seen.has(key)) continue
    seen.add(key)
    output.push(normalized)
  }

  return output
}

function splitSkillList(value?: string): string[] {
  return cleanText(value)
    .split(/[,;\n]/)
    .map((item) => item.trim())
    .filter(Boolean)
    .slice(0, 12)
}

export function extractTargetSkills(input: RoadmapInput): string[] {
  const combined = lowerText(
    [input.role, input.jobDescription, input.currentSkills, input.careerGoals, input.resumeText, input.resumeProfile]
      .filter(Boolean)
      .join(" "),
  )
  const scored: Array<{ skill: string; score: number }> = []

  for (const entry of SKILL_ALIASES) {
    const score = entry.aliases.reduce((total, alias) => total + (hasWord(combined, lowerText(alias)) ? 1 : 0), 0)
    if (score > 0) scored.push({ skill: entry.skill, score })
  }

  const role = lowerText(input.role)
  if (role.includes("frontend") || role.includes("front-end")) {
    scored.push({ skill: "React", score: 2 }, { skill: "TypeScript", score: 1 }, { skill: "Testing", score: 1 })
  }
  if (role.includes("full stack") || role.includes("full-stack") || role.includes("software")) {
    scored.push({ skill: "React", score: 1 }, { skill: "Node.js", score: 1 }, { skill: "SQL", score: 1 })
  }
  if (role.includes("data")) {
    scored.push({ skill: "Python", score: 2 }, { skill: "SQL", score: 2 }, { skill: "Data Analysis", score: 2 })
  }
  if (role.includes("ai") || role.includes("ml") || role.includes("machine learning")) {
    scored.push({ skill: "Machine Learning", score: 2 }, { skill: "Generative AI", score: 1 }, { skill: "Python", score: 1 })
  }
  if (role.includes("product")) {
    scored.push({ skill: "Product Management", score: 2 }, { skill: "Communication", score: 1 }, { skill: "Data Analysis", score: 1 })
  }

  const ranked = scored
    .reduce<Record<string, { skill: string; score: number }>>((acc, item) => {
      const key = item.skill.toLowerCase()
      acc[key] = acc[key] || { skill: item.skill, score: 0 }
      acc[key].score += item.score
      return acc
    }, {})

  const extracted = Object.values(ranked)
    .sort((a, b) => b.score - a.score || a.skill.localeCompare(b.skill))
    .map((item) => item.skill)

  const current = splitSkillList(input.currentSkills)
  const defaults = ["Communication", "Git"]
  return uniqueStrings([...extracted, ...current, ...defaults]).slice(0, 12)
}

function normalizeResource(raw: unknown, fallbackPhase?: PhaseId): CuratedResource | null {
  if (!raw || typeof raw !== "object") return null
  const item = raw as Record<string, unknown>
  const title = cleanText(item.title)
  const description = cleanText(item.description || item.snippet || item.reason)
  const url = cleanText(item.url || item.link)
  const type = cleanText(item.type).toLowerCase()
  const phase = cleanText(item.phase).toLowerCase().replace(/[^a-z]/g, "") as PhaseId

  if (!title || !url || !isValidResourceUrl(url)) return null

  return {
    title,
    type: normalizeResourceType(type),
    description: description || "Relevant resource for this phase.",
    url,
    source: cleanText(item.source) || getHostname(url),
    phase: PHASE_BLUEPRINTS.some((entry) => entry.id === phase) ? phase : fallbackPhase,
    skills: Array.isArray(item.skills) ? item.skills.map((skill) => cleanText(skill)).filter(Boolean) : undefined,
    level: normalizeLevel(cleanText(item.level)),
    cost: normalizeCost(cleanText(item.cost)),
    estimatedTime: cleanText(item.estimatedTime || item.estimated_time),
    reason: cleanText(item.reason),
    authorityScore: typeof item.authorityScore === "number" ? item.authorityScore : 7,
  }
}

function normalizeResourceType(type: string): ResourceType {
  if (type.includes("video")) return "video"
  if (type.includes("project") || type.includes("github") || type.includes("practice")) return "project"
  if (type.includes("cert") || type.includes("course")) return "certification"
  return "article"
}

function normalizeLevel(level: string): CuratedResource["level"] {
  if (level === "beginner" || level === "intermediate" || level === "advanced" || level === "all") return level
  return undefined
}

function normalizeCost(cost: string): CuratedResource["cost"] {
  if (cost === "free" || cost === "free-to-audit" || cost === "paid" || cost === "mixed") return cost
  return undefined
}

function isValidResourceUrl(url: string): boolean {
  try {
    const parsed = new URL(url)
    if (!["http:", "https:"].includes(parsed.protocol)) return false
    const host = parsed.hostname.toLowerCase()
    if (host.includes("google.") && parsed.pathname.includes("/search")) return false
    if (host === "www.youtube.com" && parsed.pathname === "/results") return false
    return true
  } catch {
    return false
  }
}

function getHostname(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "")
  } catch {
    return "Web"
  }
}

function dedupeResources(resources: CuratedResource[]): CuratedResource[] {
  const seen = new Set<string>()
  const output: CuratedResource[] = []

  for (const resource of resources) {
    const key = resource.url.replace(/\/$/, "").toLowerCase()
    if (seen.has(key)) continue
    seen.add(key)
    output.push(resource)
  }

  return output
}

function skillOverlap(resource: CuratedResource, skills: string[]): number {
  const resourceSkills = (resource.skills || []).map((skill) => skill.toLowerCase())
  return skills.reduce((total, skill) => total + (resourceSkills.includes(skill.toLowerCase()) ? 1 : 0), 0)
}

function rankResources(resources: CuratedResource[], phase: PhaseId, skills: string[], preferredType?: ResourceType): CuratedResource[] {
  return [...resources].sort((a, b) => {
    const aScore =
      skillOverlap(a, skills) * 8 +
      (a.phase === phase ? 5 : 0) +
      (preferredType && a.type === preferredType ? 4 : 0) +
      (a.authorityScore || 0)
    const bScore =
      skillOverlap(b, skills) * 8 +
      (b.phase === phase ? 5 : 0) +
      (preferredType && b.type === preferredType ? 4 : 0) +
      (b.authorityScore || 0)
    return bScore - aScore || a.title.localeCompare(b.title)
  })
}

function selectPhaseSkills(phase: PhaseId, targetSkills: string[]): string[] {
  if (phase === "profile") return uniqueStrings(["Resume Positioning", "Skill Gap Analysis", ...targetSkills.slice(0, 3)])
  if (phase === "requirements") return uniqueStrings(["Job Requirement Mapping", "Company Research", ...targetSkills.slice(0, 4)])
  if (phase === "foundations") return targetSkills.slice(0, 6)
  if (phase === "tools") return uniqueStrings([...targetSkills.slice(0, 5), "Testing", "Git", "Deployment Workflow"])
  if (phase === "portfolio") return uniqueStrings([...targetSkills.slice(0, 5), "Portfolio Development", "Applied Projects"])
  if (phase === "specialization") return uniqueStrings([...targetSkills.slice(0, 5), "Measurable Impact", "Advanced Tradeoffs"])
  return uniqueStrings(["Interview Communication", "Technical Interviewing", "Resume Storytelling", ...targetSkills.slice(0, 4)])
}

function createMilestones(phase: PhaseId, role: string, company: string, skills: string[]): string[] {
  const topSkills = skills.filter((skill) => !skill.toLowerCase().includes("interview")).slice(0, 4)

  if (phase === "profile") {
    return [
      "Summarize current resume strengths, missing proof, and strongest transferable skills",
      `Define the learning target for a ${role} at ${company}`,
      "Rank skill gaps by job-description importance and candidate readiness",
      "Create a weekly plan that balances learning, projects, and interview preparation",
      "Rewrite the candidate positioning statement for this exact role",
    ]
  }

  if (phase === "requirements") {
    return [
      `Extract must-have and nice-to-have requirements for the ${role} role`,
      "Map each requirement to evidence you already have or need to build",
      `Research ${company}'s product, team, values, and interview style`,
      "Create a weekly study plan ranked by job-description importance",
      "Turn the job post into a checklist for projects, resume bullets, and interview stories",
    ]
  }

  if (phase === "foundations") {
    return [
      `Complete focused learning blocks for ${topSkills.slice(0, 2).join(" and ") || "the core skills"}`,
      "Build small exercises that prove each required skill independently",
      "Create concise notes and examples for interview review",
      "Close the highest-risk skill gaps before starting the portfolio build",
      "Validate fundamentals by explaining each concept in job-interview language",
    ]
  }

  if (phase === "tools") {
    return [
      "Set up a clean development workflow with Git, documentation, and issue tracking",
      "Practice the tools, frameworks, and deployment path visible in the job description",
      "Add testing, monitoring, or quality checks that match production expectations",
      "Deploy a small end-to-end proof of concept and document the tradeoffs",
      "Create repeatable templates for future portfolio projects",
    ]
  }

  if (phase === "portfolio") {
    return [
      `Build one flagship project that mirrors ${company}'s likely business or technical domain`,
      "Add tests, documentation, deployment notes, and measurable outcomes",
      "Publish a concise case study explaining tradeoffs and impact",
      "Review the project against every major requirement in the job post",
      "Create two resume bullets from the project using metrics and role-specific language",
    ]
  }

  if (phase === "specialization") {
    return [
      `Add one advanced feature that would matter to a ${role} team at ${company}`,
      "Benchmark or measure the project so it has credible outcomes",
      "Harden the project with security, performance, accessibility, or reliability improvements",
      "Prepare a short technical write-up explaining decisions and alternatives",
      "Get feedback from a peer, mentor, or community and revise the work",
    ]
  }

  return [
    "Prepare technical stories for each portfolio project and major skill",
    "Practice role-specific technical or case interview questions",
    `Prepare company-specific questions and a ${company} outreach plan`,
    "Finalize resume bullets that connect directly to the job requirements",
    "Run at least two mock interviews and capture what needs another review pass",
  ]
}

function createProjectIdeas(phase: PhaseId, role: string, company: string, skills: string[]): ProjectIdea[] {
  const primarySkills = skills.filter((skill) => !skill.toLowerCase().includes("interview")).slice(0, 4)
  const skillLabel = primarySkills.slice(0, 3).join(", ") || "target skills"

  if (phase === "profile" || phase === "requirements") {
    return [
      {
        title: `${role} requirement tracker`,
        description: `Build a small tracker that maps every ${company} job requirement to skills, proof, resources, and resume bullets.`,
        difficulty: "beginner",
        deliverables: ["Requirement matrix", "Skill gap score", "Weekly priority plan"],
        skills: primarySkills,
      },
    ]
  }

  if (phase === "foundations") {
    return [
      {
        title: `${skillLabel} fundamentals lab`,
        description: "Create a set of focused exercises that prove the fundamentals before starting the larger portfolio project.",
        difficulty: "beginner",
        deliverables: ["Practice repo", "Short explanations", "Before/after skill notes"],
        skills: primarySkills,
      },
    ]
  }

  if (phase === "tools") {
    return [
      {
        title: "Production workflow starter",
        description: "Set up a deployable starter project with testing, linting, environment variables, and clear documentation.",
        difficulty: "intermediate",
        deliverables: ["Deployed demo", "Test suite", "Setup guide"],
        skills: uniqueStrings([...primarySkills, "Git", "Testing"]),
      },
    ]
  }

  if (phase === "portfolio") {
    return [
      {
        title: `${company}-style ${role} flagship project`,
        description: `Build a realistic project inspired by ${company}'s domain that demonstrates ${skillLabel}.`,
        difficulty: "intermediate",
        deliverables: ["Live demo", "GitHub repository", "Case study", "Resume bullets"],
        skills: primarySkills,
      },
      {
        title: "Role-specific automation or analytics tool",
        description: `Create a tool that solves a problem a ${role} would naturally own, with clear inputs, outputs, and measurable value.`,
        difficulty: "intermediate",
        deliverables: ["Working prototype", "User flow", "Impact summary"],
        skills: primarySkills,
      },
    ]
  }

  if (phase === "specialization") {
    return [
      {
        title: "Advanced feature extension",
        description: "Extend the flagship project with a performance, AI, security, data, or scalability feature that differentiates the candidate.",
        difficulty: "advanced",
        deliverables: ["Advanced feature", "Benchmark or metric", "Technical write-up"],
        skills: primarySkills,
      },
    ]
  }

  return [
    {
      title: "Interview story portfolio",
      description: "Turn projects into concise interview stories with problem, constraints, decisions, impact, and tradeoffs.",
      difficulty: "beginner",
      deliverables: ["STAR stories", "Project walkthrough", "Mock interview notes"],
      skills: uniqueStrings(["Communication", ...primarySkills]),
    },
  ]
}

function selectResourcesForPhase(
  pool: CuratedResource[],
  phase: PhaseId,
  skills: string[],
  usedUrls: Set<string>,
): CuratedResource[] {
  const selected: CuratedResource[] = []
  const mix = PHASE_RESOURCE_MIX[phase]

  for (const preferredType of mix) {
    const candidate = rankResources(pool, phase, skills, preferredType).find((resource) => {
      const key = resource.url.toLowerCase()
      return resource.type === preferredType && !usedUrls.has(key)
    })

    if (candidate) {
      selected.push({ ...candidate, phase })
      usedUrls.add(candidate.url.toLowerCase())
    }
  }

  for (const candidate of rankResources(pool, phase, skills)) {
    if (selected.length >= 6) break
    const key = candidate.url.toLowerCase()
    if (usedUrls.has(key)) continue
    selected.push({ ...candidate, phase })
    usedUrls.add(key)
  }

  return selected.slice(0, 6)
}

function parseJsonObject(text: string): unknown {
  const cleaned = text
    .trim()
    .replace(/^```json\s*/i, "")
    .replace(/^```\s*/i, "")
    .replace(/```$/i, "")
    .trim()

  try {
    return JSON.parse(cleaned)
  } catch {
    const match = cleaned.match(/\{[\s\S]*\}/)
    if (!match) throw new Error("No JSON object found")
    return JSON.parse(match[0])
  }
}

async function fetchGeminiGroundedResources(input: RoadmapInput, skills: string[]): Promise<CuratedResource[]> {
  const apiKey = process.env.GEMINI_API_KEY
  if (!apiKey || process.env.DISABLE_GEMINI_GROUNDING === "true") return []

  const timeoutMs = Number(process.env.GEMINI_GROUNDING_TIMEOUT_MS || 12000)
  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), timeoutMs)
  const model = process.env.GEMINI_SEARCH_MODEL || process.env.GEMINI_MODEL || "gemini-2.5-flash"
  const prompt = `Use Google Search to find current, reputable learning resources for this exact career roadmap.

Target role: ${input.role}
Company: ${input.company}
Experience level: ${input.experienceLevel || "mid-level"}
Candidate resume profile:
${input.resumeProfile || input.resumeText || "No resume provided"}
Detected skills: ${skills.join(", ")}
Job description:
${input.jobDescription}

Return JSON only:
{
  "resources": [
    {
      "title": "Exact page or course title",
      "type": "video | article | project | certification",
      "description": "One sentence explaining why it fits this role",
      "url": "Exact canonical URL, not a search-results page",
      "source": "Publisher or site",
      "phase": "profile | requirements | foundations | tools | portfolio | specialization | interview",
      "skills": ["Skill"],
      "level": "beginner | intermediate | advanced | all",
      "cost": "free | free-to-audit | paid | mixed",
      "estimatedTime": "Expected time"
    }
  ]
}

Rules:
- Find 3 to 5 unique resources per phase.
- Prefer official docs, university courses, well-known free curricula, and actively maintained project repositories.
- Do not include Google result pages, YouTube search pages, generic homepages, or duplicate URLs.
- Every URL must be a real resource page that directly helps the listed phase.`

  try {
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": apiKey,
      },
      signal: controller.signal,
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        tools: [{ google_search: {} }],
        generationConfig: {
          responseMimeType: "application/json",
          temperature: 0.2,
          maxOutputTokens: 4500,
        },
      }),
    })

    if (!response.ok) {
      const errorText = await response.text()
      throw new Error(`Gemini grounding failed: ${response.status} ${errorText.slice(0, 200)}`)
    }

    const data = (await response.json()) as {
      candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>
    }
    const text = data.candidates?.[0]?.content?.parts?.map((part) => part.text || "").join("\n") || ""
    if (!text.trim()) return []

    const parsed = parseJsonObject(text) as { resources?: unknown[] }
    const normalized = (parsed.resources || [])
      .map((resource) => normalizeResource(resource))
      .filter((resource): resource is CuratedResource => Boolean(resource))
      .map((resource) => ({ ...resource, authorityScore: resource.authorityScore || 8 }))

    return dedupeResources(normalized)
  } finally {
    clearTimeout(timeout)
  }
}

export async function curateRoadmapResources(input: RoadmapInput): Promise<CurationResult> {
  const targetSkills = extractTargetSkills(input)
  const warnings: string[] = []
  let groundedResources: CuratedResource[] = []

  try {
    groundedResources = await fetchGeminiGroundedResources(input, targetSkills)
  } catch (error) {
    warnings.push(error instanceof Error ? error.message : "Gemini grounded search failed")
  }

  const provider = groundedResources.length > 0 ? "gemini-grounded-search+trusted-catalog" : "trusted-catalog"
  const pool = dedupeResources([...groundedResources, ...TRUSTED_RESOURCES])
  const usedUrls = new Set<string>()

  const phases = PHASE_BLUEPRINTS.map((blueprint) => {
    const skills = selectPhaseSkills(blueprint.id, targetSkills)
    const resources = selectResourcesForPhase(pool, blueprint.id, skills, usedUrls)
    return {
      ...blueprint,
      skills,
      milestones: createMilestones(blueprint.id, input.role, input.company, skills),
      projectIdeas: createProjectIdeas(blueprint.id, input.role, input.company, skills),
      resources,
    }
  })

  return {
    targetSkills,
    phases,
    resources: phases.flatMap((phase) => phase.resources),
    provider,
    warnings,
  }
}

function normalizeStringArray(value: unknown): string[] {
  if (!Array.isArray(value)) return []
  return uniqueStrings(value.map((item) => cleanText(item)).filter(Boolean)).slice(0, 8)
}

function normalizeProjectIdeas(value: unknown): ProjectIdea[] {
  if (!Array.isArray(value)) return []

  return value
    .map((item) => {
      if (!item || typeof item !== "object") return null
      const record = item as Record<string, unknown>
      const title = cleanText(record.title)
      const description = cleanText(record.description)
      if (!title || !description) return null

      const difficulty = cleanText(record.difficulty).toLowerCase()
      return {
        title,
        description,
        difficulty:
          difficulty === "beginner" || difficulty === "intermediate" || difficulty === "advanced"
            ? difficulty
            : "intermediate",
        deliverables: normalizeStringArray(record.deliverables).slice(0, 5),
        skills: normalizeStringArray(record.skills).slice(0, 6),
      } satisfies ProjectIdea
    })
    .filter((item): item is ProjectIdea => Boolean(item))
    .slice(0, 3)
}

function normalizeRoadmapResource(resource: unknown, allowedResources: CuratedResource[]): CuratedResource | null {
  const normalized = normalizeResource(resource)
  if (!normalized) return null

  const matchingEvidence = allowedResources.find(
    (evidence) => evidence.url.replace(/\/$/, "").toLowerCase() === normalized.url.replace(/\/$/, "").toLowerCase(),
  )

  if (!matchingEvidence) return null

  return {
    ...matchingEvidence,
    description: normalized.description || matchingEvidence.description,
    reason: normalized.reason || matchingEvidence.reason,
  }
}

export function normalizeRoadmapDraft(
  input: RoadmapInput,
  draft: unknown,
  curation: CurationResult,
  aiProvider: string,
) {
  const draftRecord = draft && typeof draft === "object" ? (draft as Record<string, unknown>) : {}
  const draftPhases = Array.isArray(draftRecord.phases) ? draftRecord.phases : []
  const allowedResources = curation.resources
  const usedUrls = new Set<string>()

  const phases = curation.phases.map((curatedPhase, index) => {
    const draftPhase = draftPhases[index] && typeof draftPhases[index] === "object" ? (draftPhases[index] as Record<string, unknown>) : {}
    const draftResources = Array.isArray(draftPhase.resources) ? draftPhase.resources : []
    const acceptedDraftResources = draftResources
      .map((resource) => normalizeRoadmapResource(resource, allowedResources))
      .filter((resource): resource is CuratedResource => Boolean(resource))
      .filter((resource) => {
        const key = resource.url.toLowerCase()
        if (usedUrls.has(key)) return false
        usedUrls.add(key)
        return true
      })

    const fallbackResources = curatedPhase.resources.filter((resource) => {
      const key = resource.url.toLowerCase()
      if (usedUrls.has(key)) return false
      usedUrls.add(key)
      return true
    })

    return {
      phase: cleanText(draftPhase.phase) || curatedPhase.phase,
      duration: cleanText(draftPhase.duration) || curatedPhase.duration,
      description: cleanText(draftPhase.description) || curatedPhase.description,
      skills: normalizeStringArray(draftPhase.skills).length > 0 ? normalizeStringArray(draftPhase.skills) : curatedPhase.skills,
      milestones:
        normalizeStringArray(draftPhase.milestones).length > 0
          ? normalizeStringArray(draftPhase.milestones).slice(0, 5)
          : curatedPhase.milestones,
      projectIdeas:
        normalizeProjectIdeas(draftPhase.projectIdeas).length > 0
          ? normalizeProjectIdeas(draftPhase.projectIdeas)
          : curatedPhase.projectIdeas,
      resources: [...acceptedDraftResources, ...fallbackResources].slice(0, 6),
    }
  })

  const title = cleanText(draftRecord.title) || input.title || `${input.role} at ${input.company} Roadmap`
  const keySkills = normalizeStringArray(draftRecord.keySkills).length
    ? normalizeStringArray(draftRecord.keySkills).slice(0, 12)
    : curation.targetSkills
  const recommendations = normalizeStringArray(draftRecord.recommendations).length
    ? normalizeStringArray(draftRecord.recommendations).slice(0, 8)
    : [
        `Keep every project tied to a specific ${input.company} job requirement.`,
        "Avoid passive learning blocks without a deliverable or interview story.",
        "Use the resource list as evidence; replace any weak resource with a stronger official source before studying.",
        "Review the roadmap weekly and reprioritize around the skills most visible in the job description.",
      ]

  return {
    title,
    company: input.company,
    role: input.role,
    timeline: cleanText(draftRecord.timeline) || "10-16 weeks",
    overview:
      cleanText(draftRecord.overview) ||
      `A job-specific roadmap for becoming a ${input.role} at ${input.company}, built from the job description and deduped learning resources.`,
    phases,
    keySkills,
    recommendations,
    metadata: {
      aiProvider,
      curationProvider: curation.provider,
      generatedAt: new Date().toISOString(),
      evidenceResourceCount: curation.resources.length,
      targetSkills: curation.targetSkills,
      warnings: curation.warnings,
    },
  }
}

export function groupResourcesByType(resources: CuratedResource[]) {
  return resources.reduce<Record<ResourceType, CuratedResource[]>>(
    (acc, resource) => {
      acc[resource.type].push(resource)
      return acc
    },
    { video: [], article: [], project: [], certification: [] },
  )
}
