import { constructMetadata } from '@/lib/metadata';
import { Container } from '@/components/ui/Container';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ProjectCard } from '@/components/cards/ProjectCard';
import { Breadcrumb } from '@/components/layout/Breadcrumb';
import { ProjectCategory } from '@axivare/shared';

export const metadata = constructMetadata({
  title: 'Case Studies & Enterprise Projects',
  description: 'Explore high-impact enterprise software engineering case studies executed by Axivare.',
  slug: 'projects',
});

const projectsList = [
  {
    id: '1',
    slug: 'global-banking-core',
    title: 'Global Core Banking Engine',
    subtitle: 'High-frequency transaction ledger processing 100k TPS',
    description: 'Re-architected legacy core banking monolith into resilient event-driven microservices.',
    client: 'FinTech Enterprise Inc',
    category: ProjectCategory.ENTERPRISE_SOFTWARE,
    coverImage: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop',
    galleryImages: [],
    technologies: ['TypeScript', 'Node.js', 'PostgreSQL', 'Kafka', 'Docker'],
    metrics: [{ label: 'TPS', value: '100,000' }],
    featured: true,
    contentMarkdown: '',
    completedAt: '2025-12-01',
    createdAt: '',
    updatedAt: '',
  },
  {
    id: '2',
    slug: 'ai-medical-diagnostics',
    title: 'AI Medical Diagnostics Pipeline',
    subtitle: 'Real-time DICOM inference engine with 99.4% accuracy',
    description: 'Built HIPAA-compliant cloud pipeline processing medical imaging with deep neural networks.',
    client: 'HealthTech Global',
    category: ProjectCategory.AI_MACHINE_LEARNING,
    coverImage: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=800&auto=format&fit=crop',
    galleryImages: [],
    technologies: ['Python', 'TensorFlow', 'FastAPI', 'Kubernetes', 'AWS'],
    metrics: [{ label: 'Accuracy', value: '99.4%' }],
    featured: true,
    contentMarkdown: '',
    completedAt: '2026-02-15',
    createdAt: '',
    updatedAt: '',
  },
];

export default function ProjectsPage() {
  return (
    <div className="pt-28 pb-20 bg-white dark:bg-slate-950 min-h-screen transition-colors duration-200">
      <Container>
        <Breadcrumb items={[{ label: 'Projects' }]} />
        <SectionHeader
          badge="Case Studies"
          title="Enterprise Success Stories"
          subtitle="Discover how Axivare helps global leaders solve complex architectural challenges."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projectsList.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </Container>
    </div>
  );
}
