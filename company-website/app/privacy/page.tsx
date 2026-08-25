import { constructMetadata } from '@/lib/metadata';
import { Container } from '@/components/ui/Container';
import { Breadcrumb } from '@/components/layout/Breadcrumb';

export const metadata = constructMetadata({
  title: 'Privacy Policy',
  description: 'Axivare Enterprise Privacy Policy & Data Protection Protocols.',
  slug: 'privacy',
});

export default function PrivacyPage() {
  return (
    <div className="pt-28 pb-20 bg-white dark:bg-slate-950 min-h-screen transition-colors duration-200">
      <Container className="max-w-3xl space-y-6 text-slate-600 dark:text-slate-300">
        <Breadcrumb items={[{ label: 'Privacy Policy' }]} />
        <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white">Privacy Policy</h1>
        <p>Last updated: July 2026</p>
        <p>
          Axivare Software Solution is committed to safeguarding client data and maintaining enterprise-grade security protocols across all software operations.
        </p>
      </Container>
    </div>
  );
}
