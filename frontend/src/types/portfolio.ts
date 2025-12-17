import { z } from 'zod'

export const PortfolioItemSchema = z.object({
  id: z.string(),
  userId: z.string(),
  title: z.string().min(1),
  description: z.string().min(10),
  images: z.array(z.string().url()),
  technologies: z.array(z.string()),
  client: z.string().optional(),
  duration: z.string(),
  category: z.string(),
  liveUrl: z.string().url().optional(),
  githubUrl: z.string().url().optional(),
  featured: z.boolean(),
  likes: z.array(z.string()),
  views: z.number(),
  createdAt: z.string(),
  completedAt: z.string(),
})

export const ReviewSchema = z.object({
  id: z.string(),
  reviewerId: z.string(),
  revieweeId: z.string(),
  jobId: z.string().optional(),
  portfolioItemId: z.string().optional(),
  rating: z.number().min(1).max(5),
  title: z.string().min(1),
  content: z.string().min(10),
  categories: z.object({
    communication: z.number().min(1).max(5),
    quality: z.number().min(1).max(5),
    timeliness: z.number().min(1).max(5),
    professionalism: z.number().min(1).max(5),
  }),
  createdAt: z.string(),
})

export type PortfolioItem = z.infer<typeof PortfolioItemSchema>
export type Review = z.infer<typeof ReviewSchema>