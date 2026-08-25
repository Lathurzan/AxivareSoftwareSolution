import { z } from 'zod';

export const createFaqSchema = z.object({
  question: z.string().min(5),
  answer: z.string().min(5),
  category: z.string().min(2),
  order: z.number().optional(),
});

export const updateFaqSchema = createFaqSchema.partial();
