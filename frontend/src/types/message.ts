import { z } from 'zod'

export const MessageSchema = z.object({
  id: z.string(),
  conversationId: z.string(),
  senderId: z.string(),
  receiverId: z.string(),
  content: z.string().min(1),
  type: z.enum(['text', 'file', 'image', 'proposal']),
  file: z.object({
    name: z.string(),
    url: z.string().url(),
    size: z.number(),
    type: z.string(),
  }).optional(),
  isRead: z.boolean(),
  sentAt: z.string(),
  readAt: z.string().optional(),
})

export const ConversationSchema = z.object({
  id: z.string(),
  participants: z.array(z.string()),
  lastMessage: z.string().optional(),
  lastActivity: z.string(),
  unreadCount: z.number(),
  jobId: z.string().optional(),
  title: z.string().optional(),
})

export type Message = z.infer<typeof MessageSchema>
export type Conversation = z.infer<typeof ConversationSchema>