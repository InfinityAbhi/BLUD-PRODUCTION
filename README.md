# Blud AI Career Roadmap Generator

Blud AI creates job-specific career roadmaps from a target role, company, and job description. The app is built with Next.js, Supabase, and configurable AI providers for roadmap generation and resource curation.

## What Changed

- Roadmap generation now uses a provider adapter instead of being hard-wired to Groq.
- Resource selection now runs through a curation layer that extracts target skills, dedupes URLs, scores trusted sources, and can use Gemini grounded search when configured.
- AI output is normalized before saving, so repeated URLs and hallucinated resources are rejected.
- Supabase is the database source of truth; Render environment variables should hold all runtime keys.

## Tech Stack

- Next.js 15
- React 19
- TypeScript
- Tailwind CSS and shadcn/ui
- Supabase Auth and Postgres
- Render deployment
- AI providers: Gemini, OpenAI, or Groq

## Environment Variables

Set these in Render Dashboard -> your web service -> Environment.

```bash
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=

# Pick one explicitly, or leave unset to auto-select in this order:
# Gemini -> OpenAI -> Groq.
AI_PROVIDER=gemini

# Gemini is the recommended low-cost default for curation.
GEMINI_API_KEY=
GEMINI_MODEL=gemini-2.5-flash-lite
GEMINI_SEARCH_MODEL=gemini-2.5-flash

# Optional fallback/alternate providers.
OPENAI_API_KEY=
OPENAI_MODEL=gpt-5.4-mini

GROQ_API_KEY=
GROQ_MODEL=llama-3.3-70b-versatile

# Set to true if you want to disable Gemini's grounded resource search.
DISABLE_GEMINI_GROUNDING=false
GEMINI_GROUNDING_TIMEOUT_MS=12000
AI_GENERATION_TIMEOUT_MS=45000
RESUME_EXTRACTION_TIMEOUT_MS=12000
```

## Local Development

```bash
npm install --legacy-peer-deps
npm run dev
```

Open `http://localhost:3000`.

## Render Deployment

Deploy this project as a Render **Web Service**, not a Static Site. The app uses Next.js API routes for AI generation, Supabase writes, and chat endpoints, so it needs a Node server.

Recommended settings:

```bash
Runtime: Node
Build Command: npm ci --legacy-peer-deps && npm run build
Start Command: npm run start -- --hostname 0.0.0.0 --port $PORT
```

This repo includes `render.yaml`, so Render can also create the service from a Blueprint. Secret values are declared with `sync: false`, which means you fill them in from the Render dashboard instead of committing them.

After Render gives you a live URL, update Supabase Auth:

```bash
Site URL: https://bludai.app
Redirect URL: https://bludai.app/auth/callback
```

Keep the Render and local redirect URLs too:

```bash
https://your-render-service.onrender.com/auth/callback
http://localhost:3000/auth/callback
```

### Custom Domain

In Render, add `bludai.app` as the custom domain for the web service. Render will also add `www.bludai.app` and redirect it to the root domain.

In GoDaddy DNS, use the exact DNS targets Render shows. The typical setup is:

```bash
A      @      216.24.57.1
CNAME  www    your-render-service.onrender.com
```

Remove conflicting `A`, `AAAA`, `CNAME`, parking, or forwarding records for the website host. Keep unrelated email records such as `MX`, `TXT`, SPF, DKIM, and DMARC.

## Supabase

Run the migration in `supabase/migrations/001_initial_schema.sql` in your Supabase project. The roadmap table stores role, company, job details, and the generated roadmap JSON.

The generation endpoint uses `SUPABASE_SERVICE_ROLE_KEY` server-side only. Do not expose that key in browser code or commit it to GitHub.

## Roadmap Generation Flow

1. The API receives role, company, job description, experience level, current skills, and optional resume context.
2. Uploaded resumes are summarized through Gemini when available; pasted resume notes are used directly.
3. `lib/roadmap-curation.ts` extracts target skills and builds 7 phase-specific resource plans with project ideas.
4. If Gemini search is configured, the app asks Gemini to find current resources using Google Search grounding, with a timeout fallback.
5. `lib/roadmap-ai.ts` sends the evidence to Gemini, OpenAI, or Groq.
6. The server normalizes the model output, removes repeated or unapproved resource URLs, fills gaps from trusted sources, and saves the roadmap to Supabase.

## Key Files

- `app/api/generate-roadmap/route.ts` - main generation endpoint
- `app/api/search-resources/route.ts` - curated resource endpoint
- `lib/roadmap-curation.ts` - skill extraction, resource curation, dedupe, normalization
- `lib/roadmap-ai.ts` - Gemini/OpenAI/Groq provider adapter
- `components/create-roadmap-form.tsx` - roadmap creation UI
- `components/roadmap-viewer.tsx` - generated roadmap viewer
- `app/ats-score/page.tsx` - ATS score and resume-job fit UI
- `app/api/analyze-resume/route.ts` - resume analysis endpoint
- `lib/ats-analysis.ts` - ATS keyword scoring, AI analysis, and fallback logic makes it much more better
