import { z } from 'zod';

export const createContactMessageSchema = z.object({
  fullName: z.string().min(2, 'Full name is required'),
  email: z.string().email('Valid email is required'),
  companyName: z.string().optional(),
  phoneNumber: z.string().optional(),
  serviceCategory: z.string().optional(),
  message: z.string().min(10, 'Message must be at least 10 characters long'),
});
