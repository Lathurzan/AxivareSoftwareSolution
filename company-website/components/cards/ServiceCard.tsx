import Link from 'next/link';
import { ArrowRight, Code, Cloud, Cpu, Shield, Layers } from 'lucide-react';
import { Service } from '@axivare/shared';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/Card';

const iconMap: Record<string, React.ReactNode> = {
  Code: <Code className="h-6 w-6 text-brand-400" />,
  Cloud: <Cloud className="h-6 w-6 text-brand-400" />,
  Cpu: <Cpu className="h-6 w-6 text-brand-400" />,
  Shield: <Shield className="h-6 w-6 text-brand-400" />,
  Layers: <Layers className="h-6 w-6 text-brand-400" />,
};

export function ServiceCard({ service }: { service: Service }) {
  return (
    <Card className="flex flex-col h-full group hover:border-brand-500/50">
      <CardHeader>
        <div className="h-12 w-12 rounded-lg bg-brand-500/10 border border-brand-500/20 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
          {iconMap[service.iconName] || <Layers className="h-6 w-6 text-brand-400" />}
        </div>
        <CardTitle className="group-hover:text-brand-400 transition-colors">{service.title}</CardTitle>
        <CardDescription>{service.tagline}</CardDescription>
      </CardHeader>

      <CardContent className="flex-1 space-y-3">
        <p className="text-sm text-slate-600 dark:text-slate-300">{service.description}</p>
        <ul className="space-y-1.5 pt-2">
          {service.features.slice(0, 3).map((feat, i) => (
            <li key={i} className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-400" />
              {feat.title}
            </li>
          ))}
        </ul>
      </CardContent>

      <CardFooter>
        <Link href={`/services/${service.slug}`} className="inline-flex items-center gap-2 text-xs font-semibold text-brand-400 hover:gap-3 transition-all">
          Learn More <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </CardFooter>
    </Card>
  );
}
