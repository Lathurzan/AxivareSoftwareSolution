import { constructMetadata } from '@/lib/metadata';
import { HeroSection } from '@/components/hero/HeroSection';
import { StatsSection } from '@/components/sections/StatsSection';
import { CTASection } from '@/components/sections/CTASection';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Container } from '@/components/ui/Container';
import { ServiceCard } from '@/components/cards/ServiceCard';
import { ServiceCategory } from '@axivare/shared';

export const metadata = constructMetadata({
  title: 'Enterprise Software & Cloud Engineering',
  description: 'Axivare architects mission-critical enterprise systems, cloud platforms, and AI automation.',
});

const sampleServices = [
  {
    id: '1',
    slug: 'custom-software',
    title: 'Custom Enterprise Software',
    tagline: 'High-throughput scalable applications',
    description: 'Bespoke enterprise applications engineered with clean modular architecture and strict API contracts.',
    category: ServiceCategory.CUSTOM_SOFTWARE,
    iconName: 'Code',
    features: [
      { title: 'Modular Architecture', description: 'Domain-driven design', iconName: 'Layers' },
      { title: 'Strict Type Safety', description: 'Zero any type guarantee', iconName: 'Code' },
    ],
    benefits: ['Zero downtime migrations', 'Scalable microservices'],
    deliverables: ['Source code', 'API contracts'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '2',
    slug: 'cloud-architecture',
    title: 'Cloud Architecture & Infrastructure',
    tagline: 'Multi-cloud resiliency and DevOps automation',
    description: 'Containerized Kubernetes pipelines, infrastructure-as-code, and 99.99% SLA availability.',
    category: ServiceCategory.CLOUD_ARCHITECTURE,
    iconName: 'Cloud',
    features: [
      { title: 'Kubernetes Orchestration', description: 'Auto-scaling nodes', iconName: 'Cloud' },
      { title: 'Terraform IaC', description: 'Automated provisioning', iconName: 'Layers' },
    ],
    benefits: ['Reduced cloud cost by 30%', 'Automated failover'],
    deliverables: ['Terraform scripts', 'Monitoring dashboards'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '3',
    slug: 'ai-solutions',
    title: 'AI & Machine Learning Systems',
    tagline: 'Predictive analytics & intelligent workflows',
    description: 'Enterprise AI pipelines integrating LLM agents, vector embeddings, and real-time inference engines.',
    category: ServiceCategory.AI_SOLUTIONS,
    iconName: 'Cpu',
    features: [
      { title: 'LLM Integration', description: 'RAG & agentic workflows', iconName: 'Cpu' },
      { title: 'Predictive Models', description: 'Custom model fine-tuning', iconName: 'Code' },
    ],
    benefits: ['Workflow automation', 'Actionable insights'],
    deliverables: ['Trained models', 'API wrappers'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsSection />

      <section className="py-24 bg-white dark:bg-slate-950 transition-colors duration-200">
        <Container>
          <SectionHeader
            badge="Core Capabilities"
            title="Enterprise Engineering Services"
            subtitle="Architected for maximum reliability, speed, and continuous scalability."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {sampleServices.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
