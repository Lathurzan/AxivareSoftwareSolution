import { constructMetadata } from '@/lib/metadata';
import { Container } from '@/components/ui/Container';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Breadcrumb } from '@/components/layout/Breadcrumb';

export const metadata = constructMetadata({
  title: 'About Axivare Software Solution',
  description: 'Enterprise software architecture philosophy, mission, and engineering standards.',
  slug: 'about',
});

export default function AboutPage() {
  return (
    <div className="pt-28 pb-20 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 min-h-screen transition-colors duration-200">
      <Container className="space-y-12">
        <Breadcrumb items={[{ label: 'About Us' }]} />
        <SectionHeader
          badge="Engineering Philosophy"
          title="We Build Enterprise Products, Never Simple Websites"
          subtitle="Modular, scalable, maintainable, testable, and built to empower modern enterprises."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-slate-600 dark:text-slate-300">
          <div className="p-6 rounded-xl bg-slate-50 border border-slate-200 dark:bg-slate-900 dark:border-slate-800 space-y-4">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">Single Responsibility Architecture</h3>
            <p>
              Every directory, component, and utility function has a dedicated, single responsibility. We eliminate monolithic clutter to allow onboarding new engineers in minutes.
            </p>
          </div>
          <div className="p-6 rounded-xl bg-slate-50 border border-slate-200 dark:bg-slate-900 dark:border-slate-800 space-y-4">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">Strict Type Safety & API Contracts</h3>
            <p>
              Our codebases mandate 100% strict TypeScript without fallback `any` types. Frontends communicate with backend services exclusively via REST APIs.
            </p>
          </div>
        </div>
      </Container>
    </div>
  );
}
