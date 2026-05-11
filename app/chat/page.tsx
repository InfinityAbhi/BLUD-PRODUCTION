"use client"

import { useState, useEffect } from "react"
import { useAuth } from "@/components/auth-provider"
import { ChatSidebar } from "@/components/chat-sidebar"
import { ChatInterface } from "@/components/chat-interface"
import { Button } from "@/components/ui/button"
import { LogOut, User } from "lucide-react"
import { useRouter } from "next/navigation"
import Head from "next/head"

export default function ChatPage() {
  const { user, loading, signOut } = useAuth()
  const [selectedChatId, setSelectedChatId] = useState<string | null>(null)
  const [refreshTrigger, setRefreshTrigger] = useState(0)
  const router = useRouter()

  useEffect(() => {
    document.title = "Chat - Blud AI"

    if (!loading && !user) {
      router.push("/auth/login")
    }
  }, [user, loading, router])

  const handleNewChat = () => {
    setSelectedChatId(null)
    setRefreshTrigger((prev) => prev + 1)
  }

  const handleChatSelect = (chatId: string) => {
    setSelectedChatId(chatId)
  }

  const handleNewMessage = () => {
    setRefreshTrigger((prev) => prev + 1)
  }

  const handleSignOut = async () => {
    await signOut()
    router.push("/")
  }

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center blud-page blud-soft-bg">
        <div className="text-center">
          <img src="/blud-logo.png" alt="Blud AI" className="w-16 h-16 mx-auto mb-4 animate-pulse" />
          <p className="text-[#526561]">Loading...</p>
        </div>
      </div>
    )
  }

  if (!user) {
    return null // Will redirect
  }

  return (
    <>
      <Head>
        <title>Chat - Blud AI</title>
        <link rel="icon" href="/blud-logo.png" />
      </Head>
      <div className="h-screen flex flex-col blud-page blud-soft-bg">
        {/* Header */}
        <div className="border-b border-[#dfe6dd] bg-[#f9fbf7]/90 px-6 py-3 shadow-sm backdrop-blur-xl flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src="/blud-logo.png" alt="Blud AI" className="w-8 h-8 object-contain" />
            <div>
              <h1 className="text-base font-semibold text-[#14201f]">Blud AI Chat</h1>
              <p className="text-xs text-[#61746f]">AI-powered career guidance</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden items-center gap-2 text-sm text-[#526561] sm:flex">
              <div className="w-6 h-6 bg-[#123b35] rounded-md flex items-center justify-center">
                <User className="w-3 h-3 text-white" />
              </div>
              <span>{user.user_metadata?.full_name || user.email}</span>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleSignOut}
              className="text-[#526561] hover:text-[#123b35] hover:bg-white"
            >
              <LogOut className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 flex overflow-hidden">
          <ChatSidebar
            selectedChatId={selectedChatId}
            onChatSelect={handleChatSelect}
            onNewChat={handleNewChat}
            refreshTrigger={refreshTrigger}
          />
          <ChatInterface chatId={selectedChatId} onNewMessage={handleNewMessage} />
        </div>
      </div>
    </>
  )
}
