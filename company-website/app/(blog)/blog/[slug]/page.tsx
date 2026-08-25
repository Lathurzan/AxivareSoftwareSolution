import { constructMetadata } from '@/lib/metadata';
import { Container } from '@/components/ui/Container';
import { Breadcrumb } from '@/components/layout/Breadcrumb';
import { Badge } from '@/components/ui/Badge';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const title = resolvedParams.slug.replace('-', ' ').toUpperCase();
  return constructMetadata({
    title,
    description: `Read technical publication: ${title}`,
    slug: `blog/${resolvedParams.slug}`,
  });
}

export default async function BlogDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const titleFormatted = resolvedParams.slug.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');

  return (
    <div className="pt-28 pb-20 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 min-h-screen transition-colors duration-200">
      <Container className="space-y-8 max-w-3xl">
        <Breadcrumb items={[{ label: 'Blog', href: '/blog' }, { label: titleFormatted }]} />
        <div className="space-y-4">
          <Badge variant="brand">Engineering Article</Badge>
          <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white sm:text-5xl">{titleFormatted}</h1>
        </div>

        <article className="prose dark:prose-invert max-w-none text-slate-600 dark:text-slate-300 space-y-4">
          <p>
            When scaling software applications to enterprise volumes, maintaining strict separation of concerns and clear type definitions becomes paramount...
          </p>
        </article>
      </Container>
    </div>
  );
}
