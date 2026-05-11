"use client"

import { useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Lock, Mail, ArrowLeft, Clock, Users } from "lucide-react"
import Head from "next/head"

export default function AccessDeniedPage() {
  useEffect(() => {
    document.title = "Access Denied - Blud AI"
  }, [])

  return (
    <>
      <Head>
        <title>Access Denied - Blud AI</title>
        <link rel="icon" href="/blud-logo.png" />
      </Head>
      <div className="blud-page blud-soft-bg blud-grid-bg relative overflow-hidden">
        <div className="container mx-auto flex min-h-screen items-center justify-center px-4 py-8">
          <div className="w-full max-w-md">
            <Button
              variant="ghost"
              onClick={() => (window.location.href = "/")}
              className="mb-6 text-[#35504b] hover:bg-white/70"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Button>

            <div className="text-center mb-8">
              <div className="relative inline-block">
                <img src="/blud-logo.png" alt="Blud AI Logo" className="w-16 h-16 object-contain mx-auto mb-4" />
              </div>
              <h1 className="text-xl font-semibold text-[#10231f]">Access Restricted</h1>
              <p className="text-[#6c7a76] text-sm">Beta testing phase</p>
            </div>

            <Card className="blud-panel">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-[#f2e8df] rounded-full flex items-center justify-center mx-auto mb-4">
                  <Lock className="w-8 h-8 text-[#8f4c2e]" />
                </div>
                <CardTitle className="text-lg text-[#10231f]">Beta Access Only</CardTitle>
                <CardDescription className="text-[#6c7a76] text-sm">
                  Blud AI is currently in private beta testing
                </CardDescription>
              </CardHeader>
              <CardContent className="text-center space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-3 text-[#526561]">
                    <Clock className="w-5 h-5 text-[#197568]" />
                    <span className="text-sm">Limited beta testing phase</span>
                  </div>
                  <div className="flex items-center gap-3 text-[#526561]">
                    <Users className="w-5 h-5 text-[#6d7f74]" />
                    <span className="text-sm">Invite-only access</span>
                  </div>
                  <div className="flex items-center gap-3 text-[#526561]">
                    <Mail className="w-5 h-5 text-[#b78b4a]" />
                    <span className="text-sm">Contact us for beta access</span>
                  </div>
                </div>

                <div className="p-4 bg-[#eef4ee] border border-[#d6e1d8] rounded-lg">
                  <h3 className="text-[#123b35] font-medium mb-2">Want Beta Access?</h3>
                  <p className="text-[#526561] text-sm mb-3">
                    We're carefully selecting beta testers to help us improve the platform.
                  </p>
                  <Button
                    onClick={() =>
                      window.open(
                        "mailto:abhishekbote@gmail.com?subject=Beta Access Request - Blud AI&body=Hi, I would like to request beta access to Blud AI Career Roadmap Generator.",
                        "_blank",
                      )
                    }
                    className="w-full blud-action"
                  >
                    <Mail className="w-4 h-4 mr-2" />
                    Request Beta Access
                  </Button>
                </div>

                <div className="text-center">
                  <p className="text-[#6c7a76] text-sm">
                    Follow our progress on{" "}
                    <Button
                      variant="link"
                      className="text-[#197568] hover:text-[#123b35] p-0 h-auto font-normal"
                      onClick={() =>
                        window.open(
                          "https://www.linkedin.com/company/blud-ai?trk=public_profile_experience-item_profile-section-card_image-click",
                          "_blank",
                        )
                      }
                    >
                      LinkedIn
                    </Button>
                  </p>
                </div>
              </CardContent>
            </Card>

            <div className="text-center mt-6">
              <p className="text-[#526561]">
                Have beta credentials?{" "}
                <Button
                  variant="link"
                  className="text-[#197568] hover:text-[#123b35] p-0 h-auto font-normal"
                  onClick={() => (window.location.href = "/auth/login")}
                >
                  Try logging in again
                </Button>
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
