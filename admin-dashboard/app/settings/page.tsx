'use client';

import * as React from 'react';
import { 
  Settings, 
  ShieldCheck, 
  Bell, 
  Lock, 
  Globe, 
  Database, 
  Save 
} from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';

export default function AdminSettingsPage() {
  const [saved, setSaved] = React.useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="space-y-8 max-w-4xl">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Executive Portal System Settings
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Configure admin dashboard preferences, API connections, security compliance, and notifications.
        </p>
      </div>

      {saved && (
        <div className="p-4 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs font-semibold flex items-center gap-2">
          <ShieldCheck className="h-4 w-4" /> System configuration updated successfully.
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-6">
        {/* General Portal Info */}
        <Card className="p-6 bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 space-y-4">
          <div className="flex items-center gap-2 pb-2 border-b border-slate-100 dark:border-slate-800">
            <Globe className="h-5 w-5 text-brand-500" />
            <h2 className="text-base font-bold text-slate-900 dark:text-white">Platform Information</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Company Entity Name</label>
              <input
                type="text"
                defaultValue="Axivare Software Solution Inc."
                className="w-full h-10 px-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Primary Executive Contact</label>
              <input
                type="email"
                defaultValue="admin@axivare.com"
                className="w-full h-10 px-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none"
              />
            </div>
          </div>
        </Card>

        {/* Database & Backend Connectivity */}
        <Card className="p-6 bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 space-y-4">
          <div className="flex items-center gap-2 pb-2 border-b border-slate-100 dark:border-slate-800">
            <Database className="h-5 w-5 text-brand-500" />
            <h2 className="text-base font-bold text-slate-900 dark:text-white">Backend Microservices & Database API</h2>
          </div>

          <div className="space-y-3 text-xs">
            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Backend REST API Endpoint</label>
              <input
                type="text"
                defaultValue="https://api.axivare.com/v1"
                className="w-full h-10 px-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-mono focus:outline-none"
              />
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800">
              <div>
                <div className="font-semibold text-slate-900 dark:text-white">PostgreSQL Primary Database Node</div>
                <div className="text-[10px] text-slate-500 dark:text-slate-400">Multi-region read/write replica cluster</div>
              </div>
              <Badge variant="success">Connected (SLA 99.99%)</Badge>
            </div>
          </div>
        </Card>

        {/* Notifications & Security */}
        <Card className="p-6 bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 space-y-4">
          <div className="flex items-center gap-2 pb-2 border-b border-slate-100 dark:border-slate-800">
            <Bell className="h-5 w-5 text-brand-500" />
            <h2 className="text-base font-bold text-slate-900 dark:text-white">Alerts & Executive Notifications</h2>
          </div>

          <div className="space-y-3 text-xs">
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" defaultChecked className="h-4 w-4 rounded text-brand-600 accent-brand-600" />
              <span className="text-slate-700 dark:text-slate-300 font-medium">Send instant email alert when new website inquiry is submitted</span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" defaultChecked className="h-4 w-4 rounded text-brand-600 accent-brand-600" />
              <span className="text-slate-700 dark:text-slate-300 font-medium">Notify when monthly website revenue surpasses targets</span>
            </label>
          </div>
        </Card>

        <div className="flex justify-end">
          <Button type="submit" variant="primary" size="lg" className="gap-2">
            <Save className="h-4 w-4" /> Save System Settings
          </Button>
        </div>
      </form>
    </div>
  );
}
