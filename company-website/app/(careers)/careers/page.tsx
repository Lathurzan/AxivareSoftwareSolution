import { constructMetadata } from '@/lib/metadata';
import { Container } from '@/components/ui/Container';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { CareerCard } from '@/components/cards/CareerCard';
import { Breadcrumb } from '@/components/layout/Breadcrumb';
import { CareerDepartment } from '@axivare/shared';

export const metadata = constructMetadata({
  title: 'Engineering Careers & Roles',
  description: 'Join Axivare in building next-generation enterprise software infrastructure.',
  slug: 'careers',
});

const careersList = [
  {
    id: '1',
    slug: 'principal-cloud-architect',
    title: 'Principal Cloud Architect',
    department: CareerDepartment.ENGINEERING,
    location: 'Remote / New York',
    employmentType: 'FULL_TIME' as const,
    experienceLevel: 'Staff / Principal (8+ yrs)',
    description: 'Lead multi-cloud Kubernetes resiliency, Terraform infrastructure automation, and enterprise client architectures.',
    responsibilities: [],
    requirements: [],
    benefits: [],
    active: true,
    createdAt: '',
    updatedAt: '',
  },
  {
    id: '2',
    slug: 'senior-fullstack-engineer',
    title: 'Senior Full-Stack Engineer (Next.js & Node)',
    department: CareerDepartment.ENGINEERING,
    location: 'Remote',
    employmentType: 'FULL_TIME' as const,
    experienceLevel: 'Senior (5+ yrs)',
    description: 'Build high-performance web products with Next.js App Router, React 19, TypeScript, and microservice REST APIs.',
    responsibilities: [],
    requirements: [],
    benefits: [],
    active: true,
    createdAt: '',
    updatedAt: '',
  },
];

export default function CareersPage() {
  return (
    <div className="pt-28 pb-20 bg-white dark:bg-slate-950 min-h-screen transition-colors duration-200">
      <Container>
        <Breadcrumb items={[{ label: 'Careers' }]} />
        <SectionHeader
          badge="Join Our Team"
          title="Open Engineering Positions"
          subtitle="We are looking for world-class engineers passionate about modular design and enterprise systems."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {careersList.map((career) => (
            <CareerCard key={career.id} career={career} />
          ))}
        </div>
      </Container>
    </div>
  );
}
