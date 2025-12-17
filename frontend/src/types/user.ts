import { z } from 'zod'

export const UserSchema = z.object({
  id: z.string(),
  email: z.string().email(),
  username: z.string().min(3),
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  avatar: z.string().url().optional(),
  bio: z.string().optional(),
  title: z.string().optional(),
  company: z.string().optional(),
  location: z.string().optional(),
  skills: z.array(z.string()),
  connections: z.array(z.string()),
  followers: z.array(z.string()),
  following: z.array(z.string()),
  isVerified: z.boolean(),
  accountType: z.enum(['freelancer', 'company', 'individual']),
  hourlyRate: z.number().optional(),
  availability: z.enum(['available', 'busy', 'unavailable']),
  portfolioItems: z.array(z.string()),
  reviews: z.array(z.string()),
  createdAt: z.string(),
})

export type User = z.infer<typeof UserSchema>