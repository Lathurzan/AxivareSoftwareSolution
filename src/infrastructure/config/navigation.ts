export interface NavItem {
  label: string;
  href: string;
  badge?: string;
  isExternal?: boolean;
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Capabilities", href: "#services" },
  { label: "AI Sandbox", href: "#ai-sandbox", badge: "Live Demo" },
  { label: "Tech Stack", href: "#tech-stack" },
  { label: "Case Studies", href: "#case-studies" },
  { label: "Company", href: "#culture" },
  { label: "Insights", href: "#insights" },
  { label: "Careers", href: "#careers", badge: "We're Hiring" },
];

export const FOOTER_SECTIONS = [
  {
    title: "Capabilities",
    links: [
      { label: "Artificial Intelligence & ML", href: "#services" },
      { label: "Enterprise Software & SaaS", href: "#services" },
      { label: "Cloud Engineering & DevOps", href: "#services" },
      { label: "AI Business Agents", href: "#services" },
      { label: "Custom API & Microservices", href: "#services" },
      { label: "Data Analytics & Pipelines", href: "#services" },
    ],
  },
  {
    title: "Technology",
    links: [
      { label: "PyTorch & TensorFlow", href: "#tech-stack" },
      { label: "LLM & RAG Infrastructure", href: "#tech-stack" },
      { label: "Next.js & React Architectures", href: "#tech-stack" },
      { label: "Kubernetes & Cloud Native", href: "#tech-stack" },
      { label: "Vector Databases", href: "#tech-stack" },
      { label: "SecOps & Compliance", href: "#tech-stack" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About AXIVARE", href: "#culture" },
      { label: "Engineering Values", href: "#culture" },
      { label: "Enterprise Security & SOC2", href: "#culture" },
      { label: "Case Studies", href: "#case-studies" },
      { label: "Engineering Blog", href: "#insights" },
      { label: "Careers", href: "#careers" },
    ],
  },
  {
    title: "Interactive Tools",
    links: [
      { label: "AI Project Estimator", href: "#estimator" },
      { label: "AI Agent Sandbox", href: "#ai-sandbox" },
      { label: "System Topology Explorer", href: "#tech-stack" },
      { label: "Request Quotation", href: "#contact" },
    ],
  },
];
