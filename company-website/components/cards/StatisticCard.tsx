import { Card } from '@/components/ui/Card';

export function StatisticCard({ label, value, description }: { label: string; value: string; description?: string }) {
  return (
    <Card className="text-center p-6 bg-white/60 dark:bg-slate-900/40 border-slate-200 dark:border-slate-800/60">
      <div className="text-4xl font-extrabold text-brand-500 dark:text-brand-400 tracking-tight mb-2">{value}</div>
      <div className="text-sm font-semibold text-slate-900 dark:text-white mb-1">{label}</div>
      {description && <div className="text-xs text-slate-600 dark:text-slate-400">{description}</div>}
    </Card>
  );
}
