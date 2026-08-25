import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';

export function CTASection() {
  return (
    <section className="py-24 bg-gradient-to-b from-slate-50 via-brand-50/50 to-slate-100 dark:from-slate-950 dark:via-brand-950/20 dark:to-slate-950 relative overflow-hidden transition-colors duration-200">
      <Container className="text-center space-y-6 max-w-3xl">
        <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Ready to Scale Your Enterprise Software Infrastructure?
        </h2>
        <p className="text-lg text-slate-600 dark:text-slate-300">
          Partner with Axivare's senior software architects to build secure, high-throughput systems engineered for growth.
        </p>
        <div className="pt-4 flex justify-center">
          <Button variant="primary" size="lg" className="gap-2" asChild>
            <Link href="/contact">
              Start Enterprise Consultation <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </Container>
    </section>
  );
}
