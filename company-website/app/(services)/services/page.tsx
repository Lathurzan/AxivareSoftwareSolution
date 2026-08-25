import { constructMetadata } from '@/lib/metadata';
import { Container } from '@/components/ui/Container';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ServiceCard } from '@/components/cards/ServiceCard';
import { Breadcrumb } from '@/components/layout/Breadcrumb';
import { ServiceCategory } from '@axivare/shared';

export const metadata = constructMetadata({
  title: 'Enterprise Services & Capabilities',
  description: 'Custom software development, cloud architecture, AI systems, and security auditing.',
  slug: 'services',
});

const servicesList = [
  {
    id: '1',
    slug: 'custom-software',
    title: 'Custom Enterprise Software',
    tagline: 'High-throughput scalable applications',
    description: 'Bespoke enterprise applications engineered with clean modular architecture and strict API contracts.',
    category: ServiceCategory.CUSTOM_SOFTWARE,
    iconName: 'Code',
    features: [{ title: 'Modular Architecture', description: '', iconName: 'Layers' }],
    benefits: [],
    deliverables: [],
    createdAt: '',
    updatedAt: '',
  },
  {
    id: '2',
    slug: 'cloud-architecture',
    title: 'Cloud Architecture & Infrastructure',
    tagline: 'Multi-cloud resiliency and DevOps automation',
    description: 'Containerized Kubernetes pipelines, infrastructure-as-code, and 99.99% SLA availability.',
    category: ServiceCategory.CLOUD_ARCHITECTURE,
    iconName: 'Cloud',
    features: [{ title: 'Kubernetes Orchestration', description: '', iconName: 'Cloud' }],
    benefits: [],
    deliverables: [],
    createdAt: '',
    updatedAt: '',
  },
  {
    id: '3',
    slug: 'ai-solutions',
    title: 'AI & Machine Learning Systems',
    tagline: 'Predictive analytics & intelligent workflows',
    description: 'Enterprise AI pipelines integrating LLM agents, vector embeddings, and real-time inference engines.',
    category: ServiceCategory.AI_SOLUTIONS,
    iconName: 'Cpu',
    features: [{ title: 'LLM Integration', description: '', iconName: 'Cpu' }],
    benefits: [],
    deliverables: [],
    createdAt: '',
    updatedAt: '',
  },
  {
    id: '4',
    slug: 'security-auditing',
    title: 'Cybersecurity & Code Auditing',
    tagline: 'Zero-trust architecture and penetration testing',
    description: 'Comprehensive vulnerability assessments, static code analysis, and compliance automation.',
    category: ServiceCategory.SECURITY_AUDITING,
    iconName: 'Shield',
    features: [{ title: 'Zero Trust Security', description: '', iconName: 'Shield' }],
    benefits: [],
    deliverables: [],
    createdAt: '',
    updatedAt: '',
  },
];

export default function ServicesPage() {
  return (
    <div className="pt-28 pb-20 bg-white dark:bg-slate-950 min-h-screen transition-colors duration-200">
      <Container>
        <Breadcrumb items={[{ label: 'Services' }]} />
        <SectionHeader
          badge="Our Services"
          title="Enterprise Engineering Capabilities"
          subtitle="Explore our specialized engineering offerings designed for enterprise scalability and reliability."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {servicesList.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </Container>
    </div>
  );
}
