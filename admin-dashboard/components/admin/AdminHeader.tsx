'use client';

import * as React from 'react';
import { Search, Bell, ShieldCheck } from 'lucide-react';
import { ThemeToggle } from '@/components/ui/ThemeToggle';

export function AdminHeader() {
  return (
    <header className="h-16 border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md px-6 flex items-center justify-between sticky top-0 z-30 transition-colors duration-200">
      {/* Global Search Bar */}
      <div className="w-80 relative hidden sm:block">
        <Search className="h-4 w-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          placeholder="Search developed websites, income, clients..."
          className="w-full h-9 pl-9 pr-4 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 border border-slate-200 dark:border-slate-700 focus:border-brand-500 focus:outline-none transition-colors"
        />
      </div>

      {/* Header Controls */}
      <div className="flex items-center gap-4 ml-auto">
        <div className="flex items-center gap-1.5 text-xs text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20 font-semibold">
          <ShieldCheck className="h-3.5 w-3.5" />
          <span>84 Sites Live</span>
        </div>

        {/* Notifications */}
        <button
          aria-label="Notifications"
          className="h-9 w-9 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-300 relative transition-colors"
        >
          <Bell className="h-4 w-4" />
          <span className="h-2 w-2 rounded-full bg-brand-500 absolute top-2 right-2 animate-pulse" />
        </button>

        {/* Theme Toggle */}
        <ThemeToggle />

        {/* User Profile */}
        <div className="flex items-center gap-2 pl-3 border-l border-slate-200 dark:border-slate-800">
          <div className="h-8 w-8 rounded-full bg-brand-600 text-white flex items-center justify-center text-xs font-extrabold shadow-sm">
            AX
          </div>
          <div className="hidden md:block text-left">
            <div className="text-xs font-bold text-slate-900 dark:text-white leading-tight">Axivare Administrator</div>
            <div className="text-[10px] text-slate-500 dark:text-slate-400">admin@axivare.com</div>
          </div>
        </div>
      </div>
    </header>
  );
}
