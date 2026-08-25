import { z } from 'zod';

export const createServiceSchema = z.object({
  title: z.string().min(2),
  slug: z.string().min(2),
  tagline: z.string().min(2),
  description: z.string().min(5),
  category: z.string().min(2),
  iconName: z.string().min(2),
  features: z
    .array(
      z.object({
        title: z.string(),
        description: z.string(),
        iconName: z.string(),
      })
    )
    .default([]),
  benefits: z.array(z.string()).default([]),
  deliverables: z.array(z.string()).default([]),
  order: z.number().optional(),
});

export const updateServiceSchema = createServiceSchema.partial();
