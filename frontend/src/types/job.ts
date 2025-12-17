import { z } from 'zod'

export const JobSchema = z.object({
  id: z.string(),
  title: z.string().min(1),
  description: z.string().min(10),
  company: z.string(),
  companyId: z.string(),
  companyLogo: z.string().url().optional(),
  type: z.enum(['contract', 'freelance', 'fulltime', 'parttime']),
  category: z.string(),
  skills: z.array(z.string()),
  budget: z.object({
    min: z.number(),
    max: z.number(),
    currency: z.string(),
    type: z.enum(['hourly', 'fixed', 'salary'])
  }),
  duration: z.string().optional(),
  location: z.string().optional(),
  remote: z.boolean(),
  urgent: z.boolean(),
  featured: z.boolean(),
  applications: z.array(z.string()),
  postedBy: z.string(),
  postedAt: z.string(),
  deadline: z.string().optional(),
  status: z.enum(['open', 'in_progress', 'completed', 'closed']),
  tags: z.array(z.string()),
})

export const JobApplicationSchema = z.object({
  id: z.string(),
  jobId: z.string(),
  applicantId: z.string(),
  coverLetter: z.string().min(50),
  proposedRate: z.number().optional(),
  estimatedHours: z.number().optional(),
  portfolio: z.array(z.string()),
  status: z.enum(['pending', 'accepted', 'rejected', 'withdrawn']),
  appliedAt: z.string(),
})

export type Job = z.infer<typeof JobSchema>
export type JobApplication = z.infer<typeof JobApplicationSchema>