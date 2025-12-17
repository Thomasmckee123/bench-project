import { z } from 'zod'

export const PostSchema = z.object({
  id: z.string(),
  authorId: z.string(),
  content: z.string().min(1),
  images: z.array(z.string().url()),
  type: z.enum(['text', 'project', 'achievement', 'job_update']),
  likes: z.array(z.string()),
  comments: z.array(z.string()),
  shares: z.array(z.string()),
  tags: z.array(z.string()),
  projectDetails: z.object({
    title: z.string(),
    description: z.string(),
    technologies: z.array(z.string()),
    duration: z.string(),
    client: z.string().optional(),
  }).optional(),
  createdAt: z.string(),
  updatedAt: z.string(),
})

export const CommentSchema = z.object({
  id: z.string(),
  postId: z.string(),
  authorId: z.string(),
  content: z.string().min(1),
  likes: z.array(z.string()),
  replies: z.array(z.string()),
  createdAt: z.string(),
})

export type Post = z.infer<typeof PostSchema>
export type Comment = z.infer<typeof CommentSchema>