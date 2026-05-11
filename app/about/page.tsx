import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, BookOpenCheck, Handshake, Sparkles, Target } from "lucide-react"

import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "About Blud AI",
  description: "Meet the people behind Blud AI and the mentor helping shape its career roadmap platform.",
}

const team = [
  {
    name: "Abhishek Bote",
    role: "Founder, Blud AI",
    image: "/about-abhishek.jpg",
    accent: "bg-[#eef4ee] text-[#197568]",
    bio:
      "Abhishek is building Blud AI to make career planning more specific, practical, and accountable. The product focuses on job-aligned roadmaps, resume-aware guidance, verified resources, and project ideas people can actually use to move forward.",
  },
  {
    name: "James J. Curry",
    role: "Mentor",
    image: "/about-james-curry.jpg",
    accent: "bg-[#edf5fb] text-[#315f72]",
    bio:
      "James J. Curry mentors the Blud AI journey with experienced guidance, practical perspective, and a focus on building a platform that serves learners with clarity, trust, and real career outcomes.",
  },
]

const principles = [
  {
    icon: Target,
    title: "Specific to the goal",
    text: "Every roadmap starts from the actual role, company, experience level, and optional resume context.",
  },
  {
    icon: BookOpenCheck,
    title: "Useful over generic",
    text: "The platform is designed around milestones, resources, and portfolio work that a learner can act on.",
  },
  {
    icon: Handshake,
    title: "Built with guidance",
    text: "Mentorship and product judgment help keep Blud AI focused on practical career progress.",
  },
]

export default function AboutPage() {
  return (
    <main className="blud-page blud-soft-bg overflow-hidden">
      <section className="relative min-h-screen blud-grid-bg">
        <div className="border-b border-[#dfe6dd]/80 bg-[#f9fbf7]/90 backdrop-blur-xl">
          <div className="blud-shell flex h-16 items-center justify-between">
            <Link href="/" className="flex items-center gap-3">
              <img src="/blud-logo.png" alt="Blud AI" className="h-9 w-9 rounded-md object-contain" />
              <span className="text-sm font-semibold tracking-wide text-[#172b27]">Blud AI</span>
            </Link>
            <div className="flex items-center gap-3">
              <Link href="/" className="hidden text-sm font-medium text-[#526561] hover:text-[#10231f] sm:inline-flex">
                Home
              </Link>
              <Link
                href="/auth/login"
                className="hidden text-sm font-medium text-[#526561] hover:text-[#10231f] sm:inline-flex"
              >
                Sign in
              </Link>
              <Button asChild className="blud-action">
                <Link href="/auth/signup">
                  Get started
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>

        <div className="blud-shell pb-20 pt-20">
          <div className="mx-auto max-w-4xl text-center">
            <div className="mb-6 flex justify-center">
              <span className="blud-badge">
                <Sparkles className="h-3.5 w-3.5 text-[#197568]" />
                About Blud AI
              </span>
            </div>
            <h1 className="text-balance text-5xl font-semibold leading-[1.02] tracking-tight text-[#10201d] sm:text-6xl">
              Career guidance shaped by product focus and real mentorship.
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-pretty text-base leading-7 text-[#526561] sm:text-lg">
              Blud AI exists to help people move from uncertainty to a clear career plan: what to learn, what to build,
              what to prove, and how to prepare for the role they actually want.
            </p>
          </div>

          <div className="mt-16 grid gap-6 lg:grid-cols-2">
            {team.map((member) => (
              <article
                key={member.name}
                className="overflow-hidden rounded-lg border border-[#dfe6dd] bg-white/90 shadow-[0_18px_60px_rgba(23,43,39,0.08)]"
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-[#eef2ee]">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover"
                    priority={member.name === "Abhishek Bote"}
                  />
                </div>
                <div className="p-6 sm:p-7">
                  <span className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${member.accent}`}>
                    {member.role}
                  </span>
                  <h2 className="mt-4 text-2xl font-semibold text-[#10231f]">{member.name}</h2>
                  <p className="mt-4 text-sm leading-7 text-[#526561]">{member.bio}</p>
                </div>
              </article>
            ))}
          </div>

          <section className="mt-16 border-y border-[#dfe6dd] py-12">
            <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.24em] text-[#61746f]">Why we are building it</p>
                <h2 className="mt-4 max-w-xl text-3xl font-semibold leading-tight text-[#10231f]">
                  Most career advice is too broad. Blud AI is built to make the next step obvious.
                </h2>
              </div>
              <div className="grid gap-3">
                {principles.map(({ icon: Icon, title, text }) => (
                  <div key={title} className="rounded-md border border-[#dfe6dd] bg-white/75 p-5">
                    <Icon className="h-5 w-5 text-[#197568]" />
                    <h3 className="mt-4 text-sm font-semibold text-[#172b27]">{title}</h3>
                    <p className="mt-2 text-sm leading-6 text-[#61746f]">{text}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <div className="mt-14 flex flex-col items-center justify-between gap-5 rounded-lg border border-[#dfe6dd] bg-[#10231f] p-6 text-white sm:flex-row sm:p-8">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#b8d4cc]">Blud AI</p>
              <h2 className="mt-3 text-2xl font-semibold">Build a roadmap for the role you want next.</h2>
            </div>
            <Button asChild className="bg-white text-[#10231f] hover:bg-[#edf2ee]">
              <Link href="/auth/signup">
                Start planning
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </main>
  )
}
