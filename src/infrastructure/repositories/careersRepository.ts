import { JobPosition } from "@/domain/types";

export const CAREER_POSITIONS: JobPosition[] = [
  {
    id: "principal-ai-systems-architect",
    title: "Principal AI Systems Architect",
    department: "AI Research",
    location: "Remote (Global)",
    type: "Full-Time",
    experienceLevel: "Architect",
    description: "Lead the design and implementation of AXIVARE's enterprise LLM orchestration engines, multi-agent frameworks, and high-performance vector retrieval architectures.",
    responsibilities: [
      "Architect autonomous multi-agent systems and cyclic reasoning graph execution engines",
      "Benchmark and optimize model inference latency, quantization, and GPU memory usage",
      "Work directly with Fortune 500 CTOs to design custom AI software blueprints",
      "Mentor senior AI research engineers and establish core coding standards",
    ],
    requirements: [
      "8+ years of software architecture experience with 3+ years specializing in deep learning / PyTorch / LLM frameworks",
      "Deep understanding of Transformer architectures, attention mechanisms, fine-tuning, and RAG",
      "Proven track record of deploying mission-critical AI systems in production environments",
      "B.S./M.S./Ph.D. in Computer Science or equivalent practical experience",
    ],
    techStack: ["PyTorch", "LangGraph", "Python", "vLLM", "C++", "Triton", "Qdrant", "Kubernetes"],
    postedDate: "July 2026",
  },
  {
    id: "lead-cloud-secops-engineer",
    title: "Lead Cloud & SecOps Engineer",
    department: "DevOps & Cloud",
    location: "Remote (Global)",
    type: "Full-Time",
    experienceLevel: "Lead / Staff",
    description: "Build zero-trust cloud infrastructure, multi-region Kubernetes clusters, automated GitOps deployment pipelines, and continuous SOC2 compliance automation.",
    responsibilities: [
      "Design declarative Terraform / OpenTofu modules for multi-cloud infrastructure (AWS, GCP)",
      "Maintain 99.99% SLA across high-concurrency Kubernetes clusters",
      "Enforce zero-trust security policies, Istio mTLS, and HashiCorp Vault secrets management",
      "Lead incident response protocols and disaster recovery simulations",
    ],
    requirements: [
      "6+ years in DevOps, SRE, or Cloud Infrastructure engineering",
      "Expert-level knowledge of Kubernetes, CNI plugins, Istio, Terraform, and ArgoCD",
      "Strong background in SecOps, SOC2 Type II, HIPAA, and GDPR compliance controls",
    ],
    techStack: ["Kubernetes", "AWS", "GCP", "Terraform", "ArgoCD", "Istio", "Vault", "Go"],
    postedDate: "July 2026",
  },
  {
    id: "senior-fullstack-saas-architect",
    title: "Senior Full-Stack SaaS Architect",
    department: "Engineering",
    location: "Hybrid",
    type: "Full-Time",
    experienceLevel: "Senior",
    description: "Engineer resilient multi-tenant SaaS platforms, high-concurrency microservices, and sleek glassmorphic user interfaces using Next.js, Node.js, and TypeScript.",
    responsibilities: [
      "Develop modular React/Next.js UI components adhering to strict accessibility and performance standards",
      "Design distributed database schemas, REST APIs, and GraphQL endpoints",
      "Enforce SOLID principles, domain-driven design, and clean code refactoring",
    ],
    requirements: [
      "5+ years building production web applications with Next.js, React, TypeScript, and Node.js",
      "Experience with relational databases (PostgreSQL, CockroachDB) and caching layers (Redis)",
      "Strong design sensibility for sleek UI/UX, animations, and micro-interactions",
    ],
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Node.js", "PostgreSQL", "Redis", "Framer Motion"],
    postedDate: "July 2026",
  },
];

export const getCareerPositions = (): JobPosition[] => CAREER_POSITIONS;
