import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function Breadcrumb({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb" className="flex items-center space-x-2 text-xs text-slate-500 dark:text-slate-400 mb-6">
      <Link href="/" className="hover:text-slate-900 dark:hover:text-white transition-colors">Home</Link>
      {items.map((item, index) => (
        <span key={index} className="flex items-center space-x-2">
          <ChevronRight className="h-3 w-3 text-slate-400 dark:text-slate-600" />
          {item.href ? (
            <Link href={item.href} className="hover:text-slate-900 dark:hover:text-white transition-colors">
              {item.label}
            </Link>
          ) : (
            <span className="text-brand-600 dark:text-brand-400 font-medium">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
