export type IndustryType =
  | "Startups"
  | "Enterprise"
  | "SMEs"
  | "Government"
  | "Financial Services"
  | "Healthcare"
  | "Logistics"
  | "Manufacturing"
  | "Retail"
  | "Education";

export interface ServiceItem {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  category: "AI & ML" | "Enterprise Software" | "Cloud & DevOps" | "Digital Transformation";
  iconName: string;
  features: string[];
  technologies: string[];
  deliverables: string[];
  isFeatured?: boolean;
}

export interface TechItem {
  id: string;
  name: string;
  category: "AI & ML" | "Backend & APIs" | "Cloud & DevOps" | "Frontend & Mobile" | "Databases & Storage" | "Security & Governance";
  description: string;
  iconName: string;
  level: "Core Capability" | "Enterprise Certified" | "Advanced";
  useCases: string[];
}

export interface ArchitectureNode {
  id: string;
  label: string;
  sublabel: string;
  type: "client" | "gateway" | "ai-engine" | "microservice" | "data-store" | "cloud-sec";
  x: number;
  y: number;
  connections: string[];
}

export interface MetricHighlight {
  label: string;
  value: string;
  description: string;
}

export interface CaseStudyItem {
  id: string;
  clientName: string;
  clientIndustry: IndustryType;
  clientScale: "Startup" | "SME" | "Enterprise" | "Fortune 500";
  title: string;
  tagline: string;
  challenge: string;
  solution: string;
  architectureDetails: string[];
  metrics: MetricHighlight[];
  technologiesUsed: string[];
  testimonial?: {
    quote: string;
    authorName: string;
    authorRole: string;
    avatarUrl?: string;
  };
  featured: boolean;
}

export interface EstimationOption {
  id: string;
  label: string;
  description: string;
  basePrice: number; // in USD
  baseDurationWeeks: number;
  category: "platform" | "ai-complexity" | "compliance" | "scale" | "support";
}

export interface TeamMemberAllocation {
  role: string;
  count: number;
  skills: string[];
}

export interface EstimationResult {
  estimatedBudgetMin: number;
  estimatedBudgetMax: number;
  estimatedDurationWeeks: number;
  recommendedArchitecture: string[];
  teamComposition: TeamMemberAllocation[];
  keyMilestones: string[];
  complianceGuarantees: string[];
}

export interface AIAgentResponse {
  query: string;
  timestamp: string;
  thinkingProcess: string[];
  summary: string;
  suggestedArchitecture: {
    frontend: string;
    backend: string;
    aiEngine: string;
    database: string;
    infrastructure: string;
  };
  codeSnippet?: {
    language: string;
    code: string;
  };
  securityConsiderations: string[];
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  summary: string;
  category: "AI Architecture" | "Cloud Engineering" | "Enterprise SaaS" | "Security & DevSecOps";
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  publishedAt: string;
  readTime: string;
  contentMarkdown: string;
  tags: string[];
  featured?: boolean;
}

export interface JobPosition {
  id: string;
  title: string;
  department: "Engineering" | "AI Research" | "DevOps & Cloud" | "Product & UI/UX" | "Security";
  location: "Remote (Global)" | "Hybrid" | "On-site";
  type: "Full-Time" | "Contract";
  experienceLevel: "Senior" | "Lead / Staff" | "Architect";
  description: string;
  responsibilities: string[];
  requirements: string[];
  techStack: string[];
  postedDate: string;
}

export interface LeadSubmission {
  id?: string;
  fullName: string;
  email: string;
  companyName: string;
  companySize: string;
  industry: IndustryType;
  serviceInterest: string[];
  budgetRange: string;
  timeline: string;
  projectOverview: string;
  submittedAt?: string;
}
