import { z } from "zod";

export const LeadFormSchema = z.object({
  fullName: z.string().min(2, "Full name must be at least 2 characters."),
  email: z.string().email("Please enter a valid corporate email address."),
  companyName: z.string().min(2, "Company name is required."),
  companySize: z.string().min(1, "Please select company size."),
  industry: z.string().min(1, "Please select your industry."),
  serviceInterest: z.array(z.string()).min(1, "Please select at least one capability of interest."),
  budgetRange: z.string().min(1, "Please select an estimated budget range."),
  timeline: z.string().min(1, "Please select a target timeline."),
  projectOverview: z.string().min(15, "Please provide at least 15 characters describing your project or goals."),
});

export type LeadFormData = z.infer<typeof LeadFormSchema>;

export const JobApplicationSchema = z.object({
  jobId: z.string(),
  fullName: z.string().min(2, "Full name is required."),
  email: z.string().email("Valid email address is required."),
  phone: z.string().min(7, "Valid contact number is required."),
  linkedinUrl: z.string().url("Please provide a valid LinkedIn profile URL.").or(z.string().length(0)),
  githubUrl: z.string().url("Please provide a valid GitHub profile URL.").or(z.string().length(0)),
  portfolioUrl: z.string().url("Please provide a valid URL.").or(z.string().length(0)),
  coverNote: z.string().min(20, "Please include a brief note highlighting your engineering achievements."),
});

export type JobApplicationData = z.infer<typeof JobApplicationSchema>;
