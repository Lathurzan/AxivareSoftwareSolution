import { EstimationResult, TeamMemberAllocation } from "@/domain/types";

export interface EstimationSelections {
  platformType: "web-saas" | "ai-agent" | "enterprise-suite" | "mobile-app" | "full-ecosystem";
  aiIntegration: "none" | "rag-search" | "fine-tuned-llm" | "multi-agent-swarm" | "custom-vision-predictive";
  complianceLevel: "standard" | "soc2" | "hipaa" | "gdpr-iso";
  scaleTarget: "startup-v1" | "sme-growth" | "enterprise-scale" | "global-hyper-scale";
  supportPlan: "launch-only" | "pro-active-support" | "24-7-enterprise-sla";
}

export function calculateProjectEstimate(selections: EstimationSelections): EstimationResult {
  let basePrice = 25000;
  let durationWeeks = 6;
  const recommendedTech: string[] = ["Next.js", "TypeScript", "Tailwind CSS"];
  const milestones: string[] = ["Sprint 1: Architecture Blueprint & Domain Schema"];
  const complianceGuarantees: string[] = ["Clean Code SOLID Architecture", "100% Code Ownership"];

  // Platform Type
  switch (selections.platformType) {
    case "web-saas":
      basePrice += 15000;
      durationWeeks += 4;
      recommendedTech.push("Node.js / Go", "PostgreSQL", "Redis Enterprise");
      milestones.push("Sprint 2: Core SaaS Microservices & Auth");
      break;
    case "ai-agent":
      basePrice += 25000;
      durationWeeks += 6;
      recommendedTech.push("Python FastAPI", "LangGraph", "Vector DB (Pinecone/Qdrant)");
      milestones.push("Sprint 2: Multi-Agent Cyclic Reasoning Loops");
      break;
    case "enterprise-suite":
      basePrice += 45000;
      durationWeeks += 10;
      recommendedTech.push("Go Microservices", "Kubernetes EKS", "CockroachDB");
      milestones.push("Sprint 2: Distributed Core & Event Bus");
      break;
    case "mobile-app":
      basePrice += 20000;
      durationWeeks += 5;
      recommendedTech.push("Flutter Cross-Platform", "GraphQL API");
      milestones.push("Sprint 2: Cross-Platform Native Builds");
      break;
    case "full-ecosystem":
      basePrice += 65000;
      durationWeeks += 14;
      recommendedTech.push("Next.js", "Flutter", "Go", "Python AI", "Kubernetes");
      milestones.push("Sprint 2: Full Stack Platform & AI Core");
      break;
  }

  // AI Integration
  switch (selections.aiIntegration) {
    case "rag-search":
      basePrice += 12000;
      durationWeeks += 3;
      recommendedTech.push("LlamaIndex", "Vector Search API");
      milestones.push("Sprint 3: Enterprise RAG Vector Indexing");
      break;
    case "fine-tuned-llm":
      basePrice += 28000;
      durationWeeks += 5;
      recommendedTech.push("PyTorch", "vLLM", "AWS GPU Clusters");
      milestones.push("Sprint 3: LLM Fine-Tuning & Quantization");
      break;
    case "multi-agent-swarm":
      basePrice += 35000;
      durationWeeks += 6;
      recommendedTech.push("LangGraph Swarm Engine", "Kafka Event Bus");
      milestones.push("Sprint 3: Autonomous Agent Swarm & Guardrails");
      break;
    case "custom-vision-predictive":
      basePrice += 22000;
      durationWeeks += 4;
      recommendedTech.push("PyTorch", "OpenCV", "Triton Inference");
      milestones.push("Sprint 3: Computer Vision & Anomaly Pipeline");
      break;
  }

  // Compliance
  switch (selections.complianceLevel) {
    case "soc2":
      basePrice += 10000;
      durationWeeks += 2;
      complianceGuarantees.push("SOC2 Type II Controls Audit Readiness", "HashiCorp Vault Secrets");
      break;
    case "hipaa":
      basePrice += 15000;
      durationWeeks += 3;
      complianceGuarantees.push("HIPAA BAA Compliant Data Isolation", "Immutable Audit Logging");
      break;
    case "gdpr-iso":
      basePrice += 18000;
      durationWeeks += 3;
      complianceGuarantees.push("ISO 27001 Security Blueprint", "GDPR Right-to-Erasure Pipeline");
      break;
  }

  // Scale Target
  switch (selections.scaleTarget) {
    case "sme-growth":
      basePrice *= 1.25;
      durationWeeks += 2;
      break;
    case "enterprise-scale":
      basePrice *= 1.55;
      durationWeeks += 4;
      break;
    case "global-hyper-scale":
      basePrice *= 1.95;
      durationWeeks += 6;
      break;
  }

  milestones.push(`Sprint ${Math.max(4, Math.floor(durationWeeks / 2))}: Quality Assurance, Load Testing & Security Audit`);
  milestones.push(`Sprint ${Math.ceil(durationWeeks / 2 + 1)}: Production Deployment & Knowledge Transfer`);

  const teamComposition: TeamMemberAllocation[] = [
    { role: "Lead Software Architect", count: 1, skills: ["System Design", "SOLID Principles", "Security"] },
    { role: "Senior Full-Stack Engineer", count: Math.ceil(basePrice / 35000), skills: ["TypeScript", "Next.js", "Go"] },
  ];

  if (selections.aiIntegration !== "none") {
    teamComposition.push({
      role: "Senior AI / MLOps Architect",
      count: 1,
      skills: ["PyTorch", "LangGraph", "Vector DBs"],
    });
  }

  if (selections.complianceLevel !== "standard" || selections.scaleTarget === "global-hyper-scale") {
    teamComposition.push({
      role: "DevSecOps & Cloud Architect",
      count: 1,
      skills: ["Kubernetes", "Terraform", "Zero-Trust Security"],
    });
  }

  teamComposition.push({
    role: "Senior UI/UX Designer & Accessibility Lead",
    count: 1,
    skills: ["Glassmorphism UI", "Figma", "WCAG 2.1 AAA"],
  });

  const minPrice = Math.round(basePrice * 0.9 / 1000) * 1000;
  const maxPrice = Math.round(basePrice * 1.2 / 1000) * 1000;

  return {
    estimatedBudgetMin: minPrice,
    estimatedBudgetMax: maxPrice,
    estimatedDurationWeeks: durationWeeks,
    recommendedArchitecture: Array.from(new Set(recommendedTech)),
    teamComposition,
    keyMilestones: milestones,
    complianceGuarantees,
  };
}
