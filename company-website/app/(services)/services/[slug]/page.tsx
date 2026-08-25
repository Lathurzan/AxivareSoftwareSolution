import { constructMetadata } from '@/lib/metadata';
import { Container } from '@/components/ui/Container';
import { Breadcrumb } from '@/components/layout/Breadcrumb';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const title = resolvedParams.slug.replace('-', ' ').toUpperCase();
  return constructMetadata({
    title: `${title} Service Overview`,
    description: `Enterprise ${title} capabilities offered by Axivare Software Solution.`,
    slug: `services/${resolvedParams.slug}`,
  });
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const titleFormatted = resolvedParams.slug.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');

  return (
    <div className="pt-28 pb-20 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 min-h-screen transition-colors duration-200">
      <Container className="space-y-8 max-w-4xl">
        <Breadcrumb items={[{ label: 'Services', href: '/services' }, { label: titleFormatted }]} />
        <div className="space-y-4">
          <Badge variant="brand">Enterprise Service</Badge>
          <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white sm:text-5xl">{titleFormatted}</h1>
          <p className="text-xl text-slate-600 dark:text-slate-300">
            Mission-critical architecture, robust performance, and compliance guaranteed by Axivare.
          </p>
        </div>

        <div className="p-8 rounded-xl bg-slate-50 border border-slate-200 dark:bg-slate-900 dark:border-slate-800 space-y-6">
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white">Service Deliverables & Features</h3>
          <ul className="space-y-3 text-slate-600 dark:text-slate-300 text-base">
            <li className="flex items-center gap-2">✓ Strict type-safe modular codebase</li>
            <li className="flex items-center gap-2">✓ Automated CI/CD integration and deployment scripts</li>
            <li className="flex items-center gap-2">✓ Comprehensive API contracts and documentation</li>
            <li className="flex items-center gap-2">✓ 24/7 Monitoring and SLA availability guarantees</li>
          </ul>
          <Button variant="primary" size="lg" asChild>
            <Link href="/contact">Request Service Proposal</Link>
          </Button>
        </div>
      </Container>
    </div>
  );
}
