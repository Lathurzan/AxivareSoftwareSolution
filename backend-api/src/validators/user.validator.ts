import { z } from 'zod';
import { passwordComplexitySchema } from './auth.validator';

export const createUserSchema = z.object({
  firstName: z.string().min(2),
  lastName: z.string().min(2),
  email: z.string().email(),
  password: passwordComplexitySchema,
  role: z.enum(['Super Admin', 'Admin', 'Editor']),
  phoneNumber: z.string().optional(),
  avatarUrl: z.string().url().optional(),
});

export const updateUserSchema = z.object({
  firstName: z.string().min(2).optional(),
  lastName: z.string().min(2).optional(),
  role: z.enum(['Super Admin', 'Admin', 'Editor']).optional(),
  phoneNumber: z.string().optional(),
  avatarUrl: z.string().url().optional(),
  isActive: z.boolean().optional(),
});
