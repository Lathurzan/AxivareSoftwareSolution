import { z } from 'zod';

export const createProjectSchema = z.object({
  title: z.string().min(2),
  slug: z.string().min(2),
  subtitle: z.string().min(2),
  description: z.string().min(5),
  client: z.string().min(2),
  category: z.string().min(2),
  coverImage: z.string().url(),
  galleryImages: z.array(z.string().url()).default([]),
  technologies: z.array(z.string()).default([]),
  metrics: z
    .array(
      z.object({
        label: z.string(),
        value: z.string(),
      })
    )
    .default([]),
  featured: z.boolean().default(false),
  contentMarkdown: z.string().min(10),
  completedAt: z.string().optional(),
});

export const updateProjectSchema = createProjectSchema.partial();
