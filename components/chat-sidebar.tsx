"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Card, CardContent } from "@/components/ui/card"
import { MessageSquare, Plus, Trash2, Loader2 } from "lucide-react"
import { useAuth } from "@/components/auth-provider"
import type { Chat } from "@/lib/chat"

interface ChatSidebarProps {
  selectedChatId: string | null
  onChatSelect: (chatId: string) => void
  onNewChat: () => void
  refreshTrigger?: number
}

export function ChatSidebar({ selectedChatId, onChatSelect, onNewChat, refreshTrigger = 0 }: ChatSidebarProps) {
  const { user } = useAuth()
  const [chats, setChats] = useState<Chat[]>([])
  const [loading, setLoading] = useState(true)

  const loadChats = async () => {
    if (!user) return

    try {
      setLoading(true)
      const response = await fetch("/api/chats")
      if (response.ok) {
        const data = await response.json()
        setChats(data.chats)
      }
    } catch (error) {
      console.error("Failed to load chats:", error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadChats()
  }, [user, refreshTrigger])

  const handleDeleteChat = async (chatId: string, e: React.MouseEvent) => {
    e.stopPropagation()

    if (!confirm("Delete this chat?")) return

    try {
      const response = await fetch(`/api/chats/${chatId}`, {
        method: "DELETE",
      })

      if (response.ok) {
        setChats((prev) => prev.filter((chat) => chat.id !== chatId))
        if (selectedChatId === chatId) {
          onNewChat()
        }
      }
    } catch (error) {
      console.error("Failed to delete chat:", error)
    }
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffTime = Math.abs(now.getTime() - date.getTime())
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))

    if (diffDays === 1) return "Today"
    if (diffDays === 2) return "Yesterday"
    if (diffDays <= 7) return `${diffDays - 1} days ago`
    return date.toLocaleDateString()
  }

  if (loading) {
    return (
      <div className="w-80 bg-white/80 backdrop-blur-sm border-r border-[#dfe6dd] flex items-center justify-center">
        <Loader2 className="w-6 h-6 animate-spin text-[#197568]" />
      </div>
    )
  }

  return (
    <div className="w-80 bg-white/80 backdrop-blur-sm border-r border-[#dfe6dd] flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-[#dfe6dd]">
        <Button
          onClick={onNewChat}
          className="w-full blud-action"
        >
          <Plus className="w-4 h-4 mr-2" />
          New Chat
        </Button>
      </div>

      {/* Chat List */}
      <div className="flex-1 overflow-hidden">
        <ScrollArea className="h-full">
          <div className="p-4 space-y-2">
            {chats.length === 0 ? (
              <div className="text-center py-8 text-[#61746f]">
                <MessageSquare className="w-8 h-8 mx-auto mb-2 text-[#197568]" />
                <p className="text-sm font-medium text-[#14201f]">No chats yet</p>
                <p className="text-xs mt-1">Start a conversation</p>
              </div>
            ) : (
              chats.map((chat) => (
                <Card
                  key={chat.id}
                  className={`group cursor-pointer transition-all duration-200 hover:shadow-md ${
                    selectedChatId === chat.id
                      ? "ring-2 ring-[#197568] bg-[#eef8f3]"
                      : "bg-white hover:bg-[#f7f8f4]"
                  } border-[#dfe6dd]`}
                  onClick={() => onChatSelect(chat.id)}
                >
                  <CardContent className="p-3">
                    <div className="flex items-start justify-between">
                      <div className="flex-1 min-w-0">
                        <h3 className="font-medium text-[#14201f] text-sm leading-tight truncate">{chat.title}</h3>
                        <p className="text-xs text-[#61746f] mt-1">{formatDate(chat.updated_at)}</p>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-6 w-6 p-0 text-[#8a9a95] hover:text-red-600 opacity-0 group-hover:opacity-100 transition-opacity"
                        onClick={(e) => handleDeleteChat(chat.id, e)}
                      >
                        <Trash2 className="w-3 h-3" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </ScrollArea>
      </div>
    </div>
  )
}
