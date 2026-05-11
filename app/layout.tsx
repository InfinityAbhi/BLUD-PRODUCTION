import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { AuthProvider } from "@/components/auth-provider"
import { Analytics } from "@vercel/analytics/next"

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })

export const metadata: Metadata = {
  title: "Blud AI - Career Roadmap Generator",
  description:
    "AI-powered personalized career roadmaps. Get step-by-step guidance, curated resources, and portfolio projects tailored to your dream job.",
  keywords: "career roadmap, AI career guidance, job preparation, skill development, career planning",
  authors: [{ name: "Abhishek Bote" }],
  creator: "Blud AI",
  publisher: "Blud AI",
  icons: {
    icon: "/blud-logo.png",
    shortcut: "/blud-logo.png",
    apple: "/blud-logo.png",
  },
  openGraph: {
    title: "Blud AI - Career Roadmap Generator",
    description: "Transform your career journey with AI-powered personalized roadmaps",
    url: "https://bludai.com",
    siteName: "Blud AI",
    images: [
      {
        url: "/blud-logo.png",
        width: 1200,
        height: 630,
        alt: "Blud AI Career Roadmap Generator",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Blud AI - Career Roadmap Generator",
    description: "AI-powered personalized career roadmaps for your dream job",
    images: ["/blud-logo.png"],
    creator: "@bludai",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/blud-logo.png" sizes="any" />
        <link rel="apple-touch-icon" href="/blud-logo.png" />
        <meta name="theme-color" content="#071311" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className={inter.variable}>
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  )
}
