import { constructMetadata } from '@/lib/metadata';
import { Container } from '@/components/ui/Container';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { BlogCard } from '@/components/cards/BlogCard';
import { Breadcrumb } from '@/components/layout/Breadcrumb';
import { BlogCategory } from '@axivare/shared';

export const metadata = constructMetadata({
  title: 'Engineering Blog & Thought Leadership',
  description: 'Technical insights on microservices, Next.js 15, cloud architecture, and AI.',
  slug: 'blog',
});

const blogsList = [
  {
    id: '1',
    slug: 'nextjs-15-enterprise-architecture',
    title: 'Building Next.js 15 App Router Monorepos at Enterprise Scale',
    excerpt: 'Detailed guide on Server Components, clean layer separation, and zero-any TypeScript discipline.',
    contentMarkdown: '',
    category: BlogCategory.ARCHITECTURE,
    coverImage: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=800&auto=format&fit=crop',
    author: { name: 'Dr. Marcus Vance', role: 'Principal Architect', avatarUrl: '' },
    readTimeMinutes: 8,
    published: true,
    publishedAt: '2026-03-01',
    createdAt: '',
    updatedAt: '',
  },
  {
    id: '2',
    slug: 'zero-trust-cloud-security',
    title: 'Implementing Zero-Trust Infrastructure in Kubernetes',
    excerpt: 'Best practices for automated mTLS, fine-grained RBAC, and static security auditing.',
    contentMarkdown: '',
    category: BlogCategory.DEVOPS,
    coverImage: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=800&auto=format&fit=crop',
    author: { name: 'Elena Rostova', role: 'VP of Security', avatarUrl: '' },
    readTimeMinutes: 12,
    published: true,
    publishedAt: '2026-02-20',
    createdAt: '',
    updatedAt: '',
  },
];

export default function BlogPage() {
  return (
    <div className="pt-28 pb-20 bg-white dark:bg-slate-950 min-h-screen transition-colors duration-200">
      <Container>
        <Breadcrumb items={[{ label: 'Blog' }]} />
        <SectionHeader
          badge="Engineering Insights"
          title="Architectural Thought Leadership"
          subtitle="In-depth technical articles written by senior software engineers and enterprise architects."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {blogsList.map((blog) => (
            <BlogCard key={blog.id} blog={blog} />
          ))}
        </div>
      </Container>
    </div>
  );
}
