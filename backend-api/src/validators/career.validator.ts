import { z } from 'zod';

export const createCareerSchema = z.object({
  title: z.string().min(2),
  slug: z.string().min(2),
  department: z.string().min(2),
  location: z.string().min(2),
  employmentType: z.enum(['FULL_TIME', 'PART_TIME', 'CONTRACT']),
  experienceLevel: z.string().min(2),
  description: z.string().min(10),
  responsibilities: z.array(z.string()).default([]),
  requirements: z.array(z.string()).default([]),
  benefits: z.array(z.string()).default([]),
  active: z.boolean().default(true),
});

export const updateCareerSchema = createCareerSchema.partial();

export const applyJobSchema = z.object({
  careerId: z.string().regex(/^[0-9a-fA-F]{24}$/, 'Invalid career ID'),
  fullName: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(5),
  resumeUrl: z.string().url('Valid resume URL is required'),
  coverLetter: z.string().optional(),
  portfolioUrl: z.string().url().optional(),
});
