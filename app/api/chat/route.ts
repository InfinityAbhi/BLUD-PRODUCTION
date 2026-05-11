import { createRouteHandlerClient } from "@supabase/auth-helpers-nextjs"
import { cookies } from "next/headers"
import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"
import { createChat, addMessage } from "@/lib/chat"

export async function POST(request: NextRequest) {
  try {
    const cookieStore = cookies()
    const supabase = createRouteHandlerClient({ cookies: () => cookieStore })

    const {
      data: { user },
    } = await supabase.auth.getUser()
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { message, chatId } = await request.json()

    let currentChatId = chatId

    // Create new chat if none provided
    if (!currentChatId) {
      const chatTitle = message.slice(0, 50) + (message.length > 50 ? "..." : "")
      const newChat = await createChat(user.id, chatTitle)
      currentChatId = newChat.id
    }

    // Add user message
    await addMessage(currentChatId, message, "user")

    // Here you would integrate with your AI service (Groq, OpenAI, etc.)
    // For now, we'll add a simple response
    const aiResponse = "I'm processing your request. This is where the AI response would go."
    await addMessage(currentChatId, aiResponse, "assistant")

    return NextResponse.json({
      chatId: currentChatId,
      response: aiResponse,
    })
  } catch (error) {
    console.error("Chat API error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
