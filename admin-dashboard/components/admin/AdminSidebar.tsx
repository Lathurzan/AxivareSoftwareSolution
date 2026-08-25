'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  Globe, 
  DollarSign, 
  MessageSquare, 
  Settings, 
  Layers, 
  ChevronRight,
  TrendingUp,
  Layers3
} from 'lucide-react';
import { cn } from '@/lib/utils';

const ADMIN_LINKS = [
  { label: 'Overview Dashboard', href: '/', icon: LayoutDashboard },
  { label: 'Developed Websites', href: '/projects', icon: Globe },
  { label: 'Income & Revenue', href: '/revenue', icon: DollarSign },
  { label: 'Client Inquiries', href: '/inquiries', icon: MessageSquare },
  { label: 'System Settings', href: '/settings', icon: Settings },
];

export function AdminSidebar({ className }: { className?: string }) {
  const pathname = usePathname();

  return (
    <aside className={cn(
      "w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col justify-between h-screen sticky top-0 transition-colors duration-200 z-40",
      className
    )}>
      <div className="p-5 space-y-6">
        {/* Brand Logo Header */}
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5 font-bold text-lg tracking-tight text-slate-900 dark:text-white">
            <div className="h-9 w-9 rounded-lg bg-brand-600 flex items-center justify-center text-white shadow-md shadow-brand-500/20">
              <Layers className="h-5 w-5" />
            </div>
            <div>
              <span className="block leading-none font-black text-base">AXIVARE</span>
              <span className="text-[10px] text-brand-600 dark:text-brand-400 font-bold tracking-wider uppercase">Admin Executive</span>
            </div>
          </Link>
        </div>

        {/* Financial Performance Pill */}
        <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800 flex items-center gap-3">
          <div className="h-9 w-9 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
            <TrendingUp className="h-5 w-5" />
          </div>
          <div>
            <div className="text-xs font-bold text-slate-900 dark:text-white">$248,500 YTD</div>
            <div className="text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold">+18.4% Revenue</div>
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className="space-y-1.5 pt-2">
          <div className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider px-3 mb-2">
            Executive Control
          </div>
          {ADMIN_LINKS.map((link) => {
            const Icon = link.icon;
            const isActive = pathname === link.href;

            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "flex items-center justify-between px-3.5 py-2.5 rounded-lg text-xs font-semibold transition-all group",
                  isActive
                    ? "bg-brand-600 text-white shadow-md shadow-brand-500/20"
                    : "text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white"
                )}
              >
                <div className="flex items-center gap-3">
                  <Icon className={cn("h-4 w-4", isActive ? "text-white" : "text-slate-400 dark:text-slate-500 group-hover:text-brand-600 dark:group-hover:text-brand-400")} />
                  <span>{link.label}</span>
                </div>
                {isActive && <ChevronRight className="h-3.5 w-3.5 opacity-80" />}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Footer Info */}
      <div className="p-4 border-t border-slate-200 dark:border-slate-800 text-center">
        <div className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">
          Axivare Software Solutions v2.4
        </div>
        <div className="text-[10px] text-slate-400 dark:text-slate-500 mt-0.5">
          Enterprise Analytics Console
        </div>
      </div>
    </aside>
  );
}
