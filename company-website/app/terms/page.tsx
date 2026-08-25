import { constructMetadata } from '@/lib/metadata';
import { Container } from '@/components/ui/Container';
import { Breadcrumb } from '@/components/layout/Breadcrumb';

export const metadata = constructMetadata({
  title: 'Terms of Service',
  description: 'Axivare Enterprise Platform Terms of Service.',
  slug: 'terms',
});

export default function TermsPage() {
  return (
    <div className="pt-28 pb-20 bg-white dark:bg-slate-950 min-h-screen transition-colors duration-200">
      <Container className="max-w-3xl space-y-6 text-slate-600 dark:text-slate-300">
        <Breadcrumb items={[{ label: 'Terms of Service' }]} />
        <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white">Terms of Service</h1>
        <p>Last updated: July 2026</p>
        <p>
          By engaging Axivare Software Solution platform services, clients agree to our standard enterprise service level agreements (SLAs).
        </p>
      </Container>
    </div>
  );
}
