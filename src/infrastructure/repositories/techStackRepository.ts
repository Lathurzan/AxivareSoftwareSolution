import { TechItem, ArchitectureNode } from "@/domain/types";

export const TECH_ITEMS: TechItem[] = [
  // AI & ML
  {
    id: "pytorch",
    name: "PyTorch",
    category: "AI & ML",
    description: "Primary deep learning framework for model development, custom layer construction, and distributed multi-GPU training.",
    iconName: "Flame",
    level: "Core Capability",
    useCases: ["Model Fine-Tuning", "Deep Learning Research", "Custom Neural Architectures"],
  },
  {
    id: "langchain-langgraph",
    name: "LangGraph & LangChain",
    category: "AI & ML",
    description: "State-of-the-art multi-agent orchestration, stateful agentic loops, cyclic graph execution, and LLM tool bindings.",
    iconName: "GitBranch",
    level: "Core Capability",
    useCases: ["Agentic Workflows", "Cyclic Reasoning", "Enterprise Tool Integration"],
  },
  {
    id: "vector-dbs",
    name: "Pinecone / Qdrant / PgVector",
    category: "AI & ML",
    description: "High-performance vector databases optimized for sub-10ms nearest neighbor semantic searches across billions of embeddings.",
    iconName: "Database",
    level: "Enterprise Certified",
    useCases: ["Enterprise RAG", "Semantic Document Search", "Personalization Engines"],
  },

  // Backend & APIs
  {
    id: "golang",
    name: "Go (Golang)",
    category: "Backend & APIs",
    description: "Ultra-fast compiled language used for high-concurrency microservices, gRPC backends, and low-latency API gateways.",
    iconName: "Cpu",
    level: "Core Capability",
    useCases: ["High-Throughput Microservices", "gRPC Systems", "Event Streaming Workers"],
  },
  {
    id: "nodejs-typescript",
    name: "Node.js & TypeScript",
    category: "Backend & APIs",
    description: "Strictly typed asynchronous runtime providing seamless developer ergonomics, GraphQL endpoints, and REST APIs.",
    iconName: "Code2",
    level: "Core Capability",
    useCases: ["REST & GraphQL Services", "Serverless Edge Functions", "Real-Time Sockets"],
  },
  {
    id: "python-fastapi",
    name: "Python & FastAPI",
    category: "Backend & APIs",
    description: "Asynchronous Python web framework bridging AI inference engines with production REST endpoints and WebSockets.",
    iconName: "Terminal",
    level: "Core Capability",
    useCases: ["AI Model Serving", "Asynchronous Workers", "Data Processing APIs"],
  },

  // Cloud & DevOps
  {
    id: "kubernetes-helm",
    name: "Kubernetes & ArgoCD",
    category: "Cloud & DevOps",
    description: "Container orchestration, automated auto-scaling, self-healing deployments, and GitOps-driven deployment pipelines.",
    iconName: "Boxes",
    level: "Enterprise Certified",
    useCases: ["Multi-Region Cluster Management", "GitOps Deployment", "Zero-Downtime Rollouts"],
  },
  {
    id: "terraform",
    name: "Terraform & OpenTofu",
    category: "Cloud & DevOps",
    description: "Declarative Infrastructure as Code ensuring reproducible, version-controlled cloud environments across AWS, GCP, and Azure.",
    iconName: "Cloud",
    level: "Enterprise Certified",
    useCases: ["Multi-Cloud Provisioning", "Immutable Infrastructure", "Disaster Recovery Automation"],
  },

  // Frontend & Mobile
  {
    id: "nextjs-react",
    name: "Next.js & React",
    category: "Frontend & Mobile",
    description: "Production React framework with App Router, Server Components, SSR, static optimization, and sub-second page loads.",
    iconName: "Globe",
    level: "Core Capability",
    useCases: ["Enterprise Web Applications", "Interactive Portals", "SEO-Optimized Websites"],
  },
  {
    id: "flutter",
    name: "Flutter & Dart",
    category: "Frontend & Mobile",
    description: "Google's UI toolkit for compiling single-codebase, high-performance native applications for iOS, Android, Desktop, and Web.",
    iconName: "Smartphone",
    level: "Enterprise Certified",
    useCases: ["Cross-Platform Mobile Apps", "Enterprise Field Apps", "Real-time Mobile Dashboards"],
  },

  // Security & Databases
  {
    id: "postgresql-cockroach",
    name: "PostgreSQL & CockroachDB",
    category: "Databases & Storage",
    description: "ACID-compliant relational storage with multi-region distributed SQL capabilities, partition tolerance, and strict schemas.",
    iconName: "Server",
    level: "Core Capability",
    useCases: ["Financial Ledgers", "Transactional Systems", "Distributed Enterprise Stores"],
  },
  {
    id: "zero-trust-sec",
    name: "Zero-Trust & Vault",
    category: "Security & Governance",
    description: "HashiCorp Vault secret management, mutual TLS (mTLS), OAuth2/OIDC, and automated vulnerability scanning.",
    iconName: "Lock",
    level: "Enterprise Certified",
    useCases: ["SOC2 Compliance", "Secrets Encryption", "Identity & Access Control"],
  },
];

export const TOPOLOGY_NODES: ArchitectureNode[] = [
  {
    id: "node-client",
    label: "Web & Mobile Clients",
    sublabel: "Next.js PWA / Flutter Mobile App",
    type: "client",
    x: 10,
    y: 50,
    connections: ["node-gateway"],
  },
  {
    id: "node-gateway",
    label: "Zero-Trust Cloud Gateway",
    sublabel: "Kong / Cloudflare / Envoy (mTLS)",
    type: "gateway",
    x: 32,
    y: 50,
    connections: ["node-ai-engine", "node-microservices"],
  },
  {
    id: "node-ai-engine",
    label: "AXIVARE AI Agent Engine",
    sublabel: "LangGraph / PyTorch / Vector Search",
    type: "ai-engine",
    x: 60,
    y: 25,
    connections: ["node-datastore"],
  },
  {
    id: "node-microservices",
    label: "Enterprise Microservices",
    sublabel: "Go / Node.js / Kubernetes EKS",
    type: "microservice",
    x: 60,
    y: 75,
    connections: ["node-datastore"],
  },
  {
    id: "node-datastore",
    label: "Distributed Data Lake & Vault",
    sublabel: "PostgreSQL / Pinecone / HashiCorp Vault",
    type: "data-store",
    x: 88,
    y: 50,
    connections: [],
  },
];

export const getTechItems = (): TechItem[] => TECH_ITEMS;
