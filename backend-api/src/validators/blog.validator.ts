import { z } from 'zod';

export const createBlogSchema = z.object({
  title: z.string().min(2),
  slug: z.string().min(2),
  excerpt: z.string().min(5),
  contentMarkdown: z.string().min(10),
  category: z.string().min(2),
  tags: z.array(z.string()).default([]),
  coverImage: z.string().url(),
  author: z.object({
    name: z.string().min(2),
    role: z.string().min(2),
    avatarUrl: z.string().url(),
  }),
  readTimeMinutes: z.number().optional().default(5),
  published: z.boolean().default(false),
});

export const updateBlogSchema = createBlogSchema.partial();
