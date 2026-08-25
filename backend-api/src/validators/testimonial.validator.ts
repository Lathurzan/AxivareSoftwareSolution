import { z } from 'zod';

export const createTestimonialSchema = z.object({
  clientName: z.string().min(2),
  clientRole: z.string().min(2),
  companyName: z.string().min(2),
  avatarUrl: z.string().url().optional(),
  content: z.string().min(10),
  rating: z.number().min(1).max(5).default(5),
  featured: z.boolean().default(false),
});

export const updateTestimonialSchema = createTestimonialSchema.partial();
