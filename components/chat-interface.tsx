"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Card, CardContent } from "@/components/ui/card"
import { Send, Loader2, User, Bot } from "lucide-react"
import { useAuth } from "@/components/auth-provider"
import type { Message } from "@/lib/chat"

interface ChatInterfaceProps {
  chatId: string | null
  onNewMessage: () => void
}

export function ChatInterface({ chatId, onNewMessage }: ChatInterfaceProps) {
  const { user } = useAuth()
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState("")
  const [loading, setLoading] = useState(false)
  const [loadingMessages, setLoadingMessages] = useState(false)
  const scrollAreaRef = useRef<HTMLDivElement>(null)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  // Load messages when chat changes
  useEffect(() => {
    if (chatId) {
      loadMessages()
    } else {
      setMessages([])
    }
  }, [chatId])

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const loadMessages = async () => {
    if (!chatId) return

    try {
      setLoadingMessages(true)
      const response = await fetch(`/api/chats/${chatId}`)
      if (response.ok) {
        const data = await response.json()
        setMessages(data.messages)
      }
    } catch (error) {
      console.error("Failed to load messages:", error)
    } finally {
      setLoadingMessages(false)
    }
  }

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim() || loading) return

    const message = input.trim()
    setInput("")
    setLoading(true)

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message,
          chatId,
        }),
      })

      if (response.ok) {
        const data = await response.json()

        // If this was a new chat, reload messages
        if (!chatId) {
          onNewMessage()
        } else {
          loadMessages()
        }
      }
    } catch (error) {
      console.error("Failed to send message:", error)
    } finally {
      setLoading(false)
    }
  }

  const formatTime = (dateString: string) => {
    return new Date(dateString).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  return (
    <div className="flex-1 flex flex-col bg-white/60">
      {/* Messages Area */}
      <div className="flex-1 overflow-hidden">
        <ScrollArea className="h-full" ref={scrollAreaRef}>
          <div className="p-4 space-y-4">
            {loadingMessages ? (
              <div className="flex items-center justify-center py-8">
                <Loader2 className="w-6 h-6 animate-spin text-[#197568]" />
                <span className="ml-2 text-[#61746f]">Loading messages...</span>
              </div>
            ) : messages.length === 0 ? (
              <div className="mx-auto max-w-md text-center py-20 text-[#61746f]">
                <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-md bg-[#e7f2ed]">
                  <Bot className="w-7 h-7 text-[#197568]" />
                </div>
                <h3 className="text-xl font-semibold text-[#14201f] mb-2">Start a conversation</h3>
                <p className="text-sm leading-6">Ask about roadmap tradeoffs, interview preparation, or project ideas.</p>
              </div>
            ) : (
              messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex gap-3 ${message.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  {message.role === "assistant" && (
                    <div className="w-8 h-8 bg-[#e7f2ed] rounded-md flex items-center justify-center flex-shrink-0">
                      <Bot className="w-4 h-4 text-[#197568]" />
                    </div>
                  )}

                  <Card
                    className={`max-w-[70%] ${
                      message.role === "user"
                        ? "border-[#123b35] bg-[#123b35]"
                        : "border-[#dfe6dd] bg-white shadow-sm"
                    }`}
                  >
                    <CardContent className="p-3">
                      <p
                        className={`text-sm whitespace-pre-wrap ${
                          message.role === "user" ? "text-white" : "text-[#334844]"
                        }`}
                      >
                        {message.content}
                      </p>
                      <p className={`text-xs mt-2 ${message.role === "user" ? "text-white/65" : "text-[#8a9a95]"}`}>
                        {formatTime(message.created_at)}
                      </p>
                    </CardContent>
                  </Card>

                  {message.role === "user" && (
                    <div className="w-8 h-8 bg-[#123b35] rounded-md flex items-center justify-center flex-shrink-0">
                      <User className="w-4 h-4 text-white" />
                    </div>
                  )}
                </div>
              ))
            )}
            <div ref={messagesEndRef} />
          </div>
        </ScrollArea>
      </div>

      {/* Input Area */}
      <div className="border-t border-[#dfe6dd] bg-[#f9fbf7]/90 p-4">
        <form onSubmit={handleSubmit} className="flex gap-2">
          <Textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your message..."
            className="flex-1 min-h-[44px] max-h-32 resize-none border-[#cfd9d3] bg-white text-[#14201f] placeholder:text-[#8a9a95]"
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault()
                handleSubmit(e)
              }
            }}
          />
          <Button type="submit" disabled={!input.trim() || loading} className="blud-action px-4">
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
          </Button>
        </form>
        <p className="text-xs text-[#8a9a95] mt-2">Press Enter to send, Shift+Enter for new line</p>
      </div>
    </div>
  )
}
