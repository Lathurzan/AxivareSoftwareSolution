import { LeadFormData, JobApplicationData } from "@/infrastructure/validators/forms";

export interface SubmissionResponse {
  success: boolean;
  referenceId: string;
  message: string;
  timestamp: string;
}

export async function submitLeadForm(data: LeadFormData): Promise<SubmissionResponse> {
  // Simulate network processing delay for authentic enterprise feel
  await new Promise((resolve) => setTimeout(resolve, 800));

  const referenceId = `AXI-LEAD-${Math.floor(100000 + Math.random() * 900000)}`;

  return {
    success: true,
    referenceId,
    message: `Thank you, ${data.fullName}. Your inquiry has been routed directly to AXIVARE's Senior Architecture Team. A Lead Technical Architect will review your requirements and respond within 4 business hours.`,
    timestamp: new Date().toISOString(),
  };
}

export async function submitJobApplication(data: JobApplicationData): Promise<SubmissionResponse> {
  await new Promise((resolve) => setTimeout(resolve, 800));

  const referenceId = `AXI-APP-${Math.floor(100000 + Math.random() * 900000)}`;

  return {
    success: true,
    referenceId,
    message: `Application submitted successfully! Ref ID: ${referenceId}. Our Engineering Hiring Panel will evaluate your profile and contact you shortly.`,
    timestamp: new Date().toISOString(),
  };
}
