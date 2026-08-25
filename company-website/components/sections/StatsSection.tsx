import { Container } from '@/components/ui/Container';
import { StatisticCard } from '@/components/cards/StatisticCard';

export function StatsSection() {
  const stats = [
    { label: 'System Uptime SLA', value: '99.99%', description: 'Enterprise Multi-Region Infrastructure' },
    { label: 'API Latency', value: '< 25ms', description: 'Global CDN Edge Performance' },
    { label: 'Enterprise Clients', value: '150+', description: 'Fortune 500 & Tech Pioneers' },
    { label: 'Security Compliance', value: 'SOC 2', description: 'ISO 27001 & GDPR Compliant' },
  ];

  return (
    <section className="py-16 bg-slate-100 dark:bg-slate-950 border-y border-slate-200 dark:border-slate-900 transition-colors duration-200">
      <Container>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <StatisticCard key={i} {...stat} />
          ))}
        </div>
      </Container>
    </section>
  );
}
