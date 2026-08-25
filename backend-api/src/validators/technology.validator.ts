import { z } from 'zod';

export const createTechnologySchema = z.object({
  name: z.string().min(2),
  category: z.string().min(2),
  iconName: z.string().min(2),
  description: z.string().optional(),
  order: z.number().optional(),
});

export const updateTechnologySchema = createTechnologySchema.partial();
