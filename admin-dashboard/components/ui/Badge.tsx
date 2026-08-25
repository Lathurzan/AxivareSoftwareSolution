import * as React from 'react';
import { cn } from '@/lib/utils';

export interface BadgeProps {
  variant?: 'brand' | 'slate' | 'outline' | 'success' | 'amber';
  className?: string;
  children: React.ReactNode;
}

export function Badge({ variant = 'brand', className, children }: BadgeProps) {
  const variants = {
    brand: 'bg-brand-500/10 text-brand-600 dark:text-brand-400 border border-brand-500/20',
    slate: 'bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700',
    outline: 'border border-slate-300 text-slate-600 dark:border-slate-700 dark:text-slate-400',
    success: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20',
    amber: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold tracking-wide transition-colors',
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
