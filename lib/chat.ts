import { supabase } from "./supabase"

export interface Chat {
  id: string
  user_id: string
  title: string
  created_at: string
  updated_at: string
}

export interface Message {
  id: string
  chat_id: string
  content: string
  role: "user" | "assistant"
  created_at: string
}

export const createChat = async (userId: string, title: string): Promise<Chat> => {
  const { data, error } = await supabase
    .from("chats")
    .insert({
      user_id: userId,
      title: title.slice(0, 100), // Limit title length
    })
    .select()
    .single()

  if (error) throw error
  return data
}

export const getUserChats = async (userId: string): Promise<Chat[]> => {
  const { data, error } = await supabase
    .from("chats")
    .select("*")
    .eq("user_id", userId)
    .order("updated_at", { ascending: false })

  if (error) throw error
  return data || []
}

export const getChatMessages = async (chatId: string): Promise<Message[]> => {
  const { data, error } = await supabase
    .from("messages")
    .select("*")
    .eq("chat_id", chatId)
    .order("created_at", { ascending: true })

  if (error) throw error
  return data || []
}

export const addMessage = async (chatId: string, content: string, role: "user" | "assistant"): Promise<Message> => {
  const { data, error } = await supabase
    .from("messages")
    .insert({
      chat_id: chatId,
      content,
      role,
    })
    .select()
    .single()

  if (error) throw error

  // Update chat's updated_at timestamp
  await supabase.from("chats").update({ updated_at: new Date().toISOString() }).eq("id", chatId)

  return data
}

export const deleteChat = async (chatId: string, userId: string): Promise<void> => {
  // Delete messages first (due to foreign key constraint)
  await supabase.from("messages").delete().eq("chat_id", chatId)

  // Delete chat
  const { error } = await supabase.from("chats").delete().eq("id", chatId).eq("user_id", userId)

  if (error) throw error
}

export const updateChatTitle = async (chatId: string, userId: string, title: string): Promise<void> => {
  const { error } = await supabase
    .from("chats")
    .update({
      title: title.slice(0, 100),
      updated_at: new Date().toISOString(),
    })
    .eq("id", chatId)
    .eq("user_id", userId)

  if (error) throw error
}
