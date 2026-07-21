import { CaseStudyItem } from "@/domain/types";

export const CASE_STUDIES_DATA: CaseStudyItem[] = [
  {
    id: "fintech-ai-fraud-prevention",
    clientName: "Apex Financial Global",
    clientIndustry: "Financial Services",
    clientScale: "Enterprise",
    title: "Real-Time AI Fraud Detection System Processing $12B+ Annually",
    tagline: "Sub-15ms fraud detection pipeline processing over 45,000 transactions per second with 99.8% precision.",
    challenge: "Apex Financial was experiencing high false-positive rates on legacy rules-based fraud engines, causing delayed transactions, customer friction, and $18M in annual fraud slippage.",
    solution: "AXIVARE engineered an asynchronous distributed streaming AI inference engine using PyTorch, Apache Kafka, and Go. The model analyzes multi-dimensional behavioral embeddings in under 15ms per transaction.",
    architectureDetails: [
      "Apache Kafka multi-region real-time event ingestion",
      "Custom C++ quantized PyTorch neural model serving via Triton",
      "Feature store powered by Redis Enterprise & Feast",
      "Zero-downtime Kubernetes canary deployment pipeline",
    ],
    metrics: [
      { label: "Fraud Slippage Reduction", value: "94.2%", description: "Saved $16.9M in prevented fraud loss" },
      { label: "False Positive Rate", value: "< 0.05%", description: "Reduced legitimate user friction by 88%" },
      { label: "P99 Inference Latency", value: "11.4 ms", description: "Seamless experience during peak loads" },
    ],
    technologiesUsed: ["PyTorch", "Go", "Apache Kafka", "Redis", "Triton Inference Server", "Kubernetes"],
    testimonial: {
      quote: "AXIVARE completely transformed our risk infrastructure. Their team delivered a sub-15ms AI pipeline that prevented millions in fraud within the first quarter of deployment.",
      authorName: "Marcus Vance",
      authorRole: "Chief Technology Officer, Apex Financial",
    },
    featured: true,
  },
  {
    id: "omnihealth-autonomous-rag",
    clientName: "OmniHealth Systems",
    clientIndustry: "Healthcare",
    clientScale: "Enterprise",
    title: "HIPAA-Compliant Medical RAG & Autonomous Clinical Document Processing",
    tagline: "Automating clinical chart indexing and medical coding across 4 million patient records with 99.9% HIPAA compliance auditability.",
    challenge: "Radiology clinics and hospitals faced massive backlogs in manual medical chart indexing, creating 72-hour delays in patient insurance claims and high error rates.",
    solution: "AXIVARE designed a private, self-hosted HIPAA-compliant RAG system utilizing Llama-3 70B fine-tuned on medical ontologies (ICD-10, SNOMED), coupled with Qdrant vector search and OCR pipelines.",
    architectureDetails: [
      "Strict HIPAA isolation boundary with zero external cloud API leakage",
      "Fine-tuned medical LLM with custom attention heads for clinical records",
      "Sub-second vector lookup across 40M+ chunked medical pages",
      "Full cryptographic audit logs written to immutable storage",
    ],
    metrics: [
      { label: "Processing Speedup", value: "14x Faster", description: "Chart indexing reduced from 72h to 5 min" },
      { label: "Medical Coding Accuracy", value: "99.4%", description: "Exceeded human manual audit benchmarks" },
      { label: "Annual Operational Savings", value: "$4.2M", description: "Reallocated 120,000 human staff hours" },
    ],
    technologiesUsed: ["Llama-3", "Qdrant", "Python", "FastAPI", "PostgreSQL", "Docker", "AWS Nitro Enclaves"],
    testimonial: {
      quote: "Working with AXIVARE gave us an AI system that doesn't just work—it passes every rigorous HIPAA audit with flying colors while dramatically slashing processing bottlenecks.",
      authorName: "Dr. Elena Rostova",
      authorRole: "VP of Medical Informatics, OmniHealth",
    },
    featured: true,
  },
  {
    id: "logiflow-supply-chain-agent",
    clientName: "LogiFlow Global Operations",
    clientIndustry: "Logistics",
    clientScale: "Fortune 500",
    title: "Autonomous AI Logistics Agent Swarm for Global Fleet Rerouting",
    tagline: "Dynamic AI agent network continuously adjusting 8,500 shipping routes based on real-time weather, port congestion, and fuel prices.",
    challenge: "Unpredicted port delays and weather disruptions resulted in $35M in annual fuel surcharges and missed SLA penalties across international freight lanes.",
    solution: "AXIVARE deployed a LangGraph multi-agent swarm architecture. Specialized agents continuously monitor port APIs, satellite weather feeds, and customs data to execute autonomous route adjustments.",
    architectureDetails: [
      "Multi-agent swarm running autonomous graph reasoning loops",
      "Real-time IoT telemetry ingestion via WebSockets & MQTT",
      "Automated automated route simulation & carbon impact calculation",
      "Integration with legacy SAP & Oracle ERP logistics suites",
    ],
    metrics: [
      { label: "Fuel Consumption Reduction", value: "18.5%", description: "Saved 2.4 million gallons of fuel annually" },
      { label: "On-Time Shipping SLA", value: "99.1%", description: "Up from 84% prior to deployment" },
      { label: "CO2 Emissions Cut", value: "24,000 Tons", description: "Significant sustainability milestone" },
    ],
    technologiesUsed: ["LangGraph", "Python", "Go", "PostgreSQL", "Apache Flink", "Kubernetes"],
    testimonial: {
      quote: "AXIVARE's AI agent swarm handles complex shipping decisions in real time that used to take our dispatchers hours to calculate.",
      authorName: "Siddharth Mehta",
      authorRole: "Head of Global Logistics Technology, LogiFlow",
    },
    featured: true,
  },
  {
    id: "vanguard-saas-multi-tenant",
    clientName: "Vanguard Cloud Platform",
    clientIndustry: "Startups",
    clientScale: "Startup",
    title: "Zero-to-One Multi-Tenant SaaS Platform Scaling from 0 to 1M Users",
    tagline: "Next-generation Developer API & Analytics portal engineered for sub-50ms global edge delivery.",
    challenge: "A fast-growing B2B startup needed a production-grade multi-tenant architecture capable of handling rapid user growth without architectural rewrite.",
    solution: "AXIVARE built a clean microservices architecture with Next.js, Node.js, and CockroachDB, paired with automated Terraform deployment scripts on AWS EKS.",
    architectureDetails: [
      "Tenant-isolated schema execution with automated row-level security",
      "Global Edge distribution via Cloudflare Workers",
      "Integrated Stripe billing, SAML/SSO authentication, and usage limits",
    ],
    metrics: [
      { label: "Active User Scale", value: "1.2M+", description: "Grew seamlessly with zero platform outages" },
      { label: "Average Response Time", value: "38 ms", description: "Sub-50ms latency across 5 global regions" },
      { label: "Time-To-Market", value: "10 Weeks", description: "From initial architecture plan to GA release" },
    ],
    technologiesUsed: ["Next.js", "TypeScript", "Node.js", "CockroachDB", "AWS EKS", "Stripe API"],
    featured: false,
  },
];

export const getCaseStudies = (): CaseStudyItem[] => CASE_STUDIES_DATA;
export const getFeaturedCaseStudies = (): CaseStudyItem[] => CASE_STUDIES_DATA.filter((cs) => cs.featured);
