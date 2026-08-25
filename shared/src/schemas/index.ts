import { z } from 'zod';
import { ServiceCategory } from '../enums';

export const ContactSchema = z.object({
  fullName: z.string().min(2, 'Full name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  companyName: z.string().optional(),
  phoneNumber: z.string().optional(),
  serviceCategory: z.nativeEnum(ServiceCategory).optional(),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

export type ContactInput = z.infer<typeof ContactSchema>;

export const CareerApplicationSchema = z.object({
  careerId: z.string().min(1, 'Career ID is required'),
  fullName: z.string().min(2, 'Full name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().min(7, 'Phone number is required'),
  linkedInUrl: z.string().url('Invalid LinkedIn URL').optional().or(z.literal('')),
  portfolioUrl: z.string().url('Invalid Portfolio URL').optional().or(z.literal('')),
  resumeUrl: z.string().url('Resume URL is required'),
  coverLetter: z.string().optional(),
});

export type CareerApplicationInput = z.infer<typeof CareerApplicationSchema>;

export const AuthLoginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
});

export type AuthLoginInput = z.infer<typeof AuthLoginSchema>;

export const AuthRegisterSchema = z.object({
  firstName: z.string().min(2, 'First name is required'),
  lastName: z.string().min(2, 'Last name is required'),
  email: z.string().email('Invalid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
});

export type AuthRegisterInput = z.infer<typeof AuthRegisterSchema>;
