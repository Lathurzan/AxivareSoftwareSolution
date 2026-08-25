import * as React from 'react';
import { cn } from '@/lib/utils';
import { Badge } from './Badge';

export interface SectionHeaderProps {
  badge?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  className?: string;
}

export function SectionHeader({ badge, title, subtitle, align = 'center', className }: SectionHeaderProps) {
  return (
    <div
      className={cn(
        'max-w-3xl space-y-3 mb-12',
        align === 'center' ? 'mx-auto text-center' : 'text-left',
        className
      )}
    >
      {badge && <Badge variant="brand">{badge}</Badge>}
      <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl text-slate-900 dark:text-white">
        {title}
      </h2>
      {subtitle && <p className="text-lg text-slate-600 dark:text-slate-400 font-normal">{subtitle}</p>}
    </div>
  );
}
