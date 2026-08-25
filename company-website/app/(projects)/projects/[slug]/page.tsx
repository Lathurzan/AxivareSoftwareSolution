import { constructMetadata } from '@/lib/metadata';
import { Container } from '@/components/ui/Container';
import { Breadcrumb } from '@/components/layout/Breadcrumb';
import { Badge } from '@/components/ui/Badge';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const title = resolvedParams.slug.replace('-', ' ').toUpperCase();
  return constructMetadata({
    title: `${title} Case Study`,
    description: `Detailed engineering case study for ${title}.`,
    slug: `projects/${resolvedParams.slug}`,
  });
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const titleFormatted = resolvedParams.slug.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');

  return (
    <div className="pt-28 pb-20 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 min-h-screen transition-colors duration-200">
      <Container className="space-y-8 max-w-4xl">
        <Breadcrumb items={[{ label: 'Projects', href: '/projects' }, { label: titleFormatted }]} />
        <div className="space-y-4">
          <Badge variant="brand">Enterprise Case Study</Badge>
          <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white sm:text-5xl">{titleFormatted}</h1>
        </div>

        <div className="p-8 rounded-xl bg-slate-50 border border-slate-200 dark:bg-slate-900 dark:border-slate-800 space-y-6">
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white">System Architecture & Results</h3>
          <p className="text-slate-600 dark:text-slate-300">
            Axivare deployed senior software architects to restructure legacy database bottlenecks into high-throughput streaming pipelines.
          </p>
        </div>
      </Container>
    </div>
  );
}
