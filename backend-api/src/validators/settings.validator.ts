import { z } from 'zod';

export const updateSiteSettingsSchema = z.object({
  siteTitle: z.string().optional(),
  metaDescription: z.string().optional(),
  metaKeywords: z.array(z.string()).optional(),
  maintenanceMode: z.boolean().optional(),
  allowUserRegistrations: z.boolean().optional(),
  contactNotificationEmail: z.string().email().optional(),
  customHeaderScripts: z.string().optional(),
  customFooterScripts: z.string().optional(),
});

export const updateCompanyInfoSchema = z.object({
  companyName: z.string().optional(),
  tagline: z.string().optional(),
  description: z.string().optional(),
  email: z.string().email().optional(),
  phone: z.string().optional(),
  address: z.string().optional(),
  city: z.string().optional(),
  country: z.string().optional(),
  postalCode: z.string().optional(),
  workingHours: z.string().optional(),
  googleMapsEmbedUrl: z.string().optional(),
  logoUrl: z.string().url().optional(),
  faviconUrl: z.string().url().optional(),
});
