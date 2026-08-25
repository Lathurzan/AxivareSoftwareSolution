import { constructMetadata } from '@/lib/metadata';
import { Container } from '@/components/ui/Container';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ContactForm } from '@/components/forms/ContactForm';
import { Breadcrumb } from '@/components/layout/Breadcrumb';

export const metadata = constructMetadata({
  title: 'Contact Engineering & Sales',
  description: 'Schedule a consultation with Axivare enterprise software architects.',
  slug: 'contact',
});

export default function ContactPage() {
  return (
    <div className="pt-28 pb-20 bg-white dark:bg-slate-950 min-h-screen transition-colors duration-200">
      <Container>
        <Breadcrumb items={[{ label: 'Contact' }]} />
        <SectionHeader
          badge="Get In Touch"
          title="Schedule an Enterprise Consultation"
          subtitle="Discuss your architectural requirements, system scaling, or AI initiative with our senior engineering leadership."
        />
        <ContactForm />
      </Container>
    </div>
  );
}
