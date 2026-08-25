import { constructMetadata } from '@/lib/metadata';
import { Container } from '@/components/ui/Container';
import { Breadcrumb } from '@/components/layout/Breadcrumb';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  return constructMetadata({
    title: `Career Role Details`,
    description: `Apply for engineering role at Axivare.`,
    slug: `careers/${resolvedParams.id}`,
  });
}

export default async function CareerDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;

  return (
    <div className="pt-28 pb-20 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 min-h-screen transition-colors duration-200">
      <Container className="space-y-8 max-w-3xl">
        <Breadcrumb items={[{ label: 'Careers', href: '/careers' }, { label: resolvedParams.id }]} />
        <div className="space-y-4">
          <Badge variant="brand">Open Role</Badge>
          <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white sm:text-5xl">Engineering Role Details</h1>
        </div>

        <div className="p-8 rounded-xl bg-slate-50 border border-slate-200 dark:bg-slate-900 dark:border-slate-800 space-y-6">
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white">Apply for Position</h3>
          <p className="text-slate-600 dark:text-slate-300">
            Submit your resume and engineering portfolio to join our team of architects.
          </p>
          <Button variant="primary" size="lg">Submit Application</Button>
        </div>
      </Container>
    </div>
  );
}
