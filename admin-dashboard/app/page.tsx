import Link from 'next/link';
import { 
  Globe, 
  DollarSign, 
  Users, 
  TrendingUp, 
  ArrowUpRight, 
  Plus, 
  CheckCircle2, 
  Clock, 
  PieChart as PieIcon
} from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { IncomeChart } from '@/components/admin/IncomeChart';
import { WebsitesChart } from '@/components/admin/WebsitesChart';
import { IncomeSourcesChart } from '@/components/admin/IncomeSourcesChart';

const recentProjects = [
  {
    name: 'Global Banking Core Ledger',
    client: 'FinTech Enterprise Inc',
    category: 'Custom Software',
    income: '$45,000',
    tech: 'TypeScript, Node, PostgreSQL',
    status: 'Live & Active',
  },
  {
    name: 'AI Medical Diagnostics Pipeline',
    client: 'HealthTech Global',
    category: 'AI Platform',
    income: '$38,000',
    tech: 'Python, FastAPI, AWS, LLM',
    status: 'Live & Active',
  },
  {
    name: 'Multi-Cloud Logistics Portal',
    client: 'TransGlobal Supply',
    category: 'Cloud Architecture',
    income: '$29,500',
    tech: 'Next.js, Kubernetes, Docker',
    status: 'In Development',
  },
  {
    name: 'E-Commerce Microservice Hub',
    client: 'OmniMarket Corp',
    category: 'SaaS Application',
    income: '$22,000',
    tech: 'React, Tailwind, Stripe API',
    status: 'Live & Active',
  },
];

const recentInquiries = [
  {
    name: 'Sarah Jenkins',
    company: 'Apex Robotics',
    category: 'AI Solutions',
    budget: '$30,000 - $50,000',
    time: '2 hours ago',
  },
  {
    name: 'David Chen',
    company: 'Quantum Pay Inc',
    category: 'Custom Software',
    budget: '$50,000+',
    time: '5 hours ago',
  },
  {
    name: 'Michael Vance',
    company: 'CloudScale Systems',
    category: 'Cloud Architecture',
    budget: '$20,000 - $35,000',
    time: '1 day ago',
  },
];

export default function AdminDashboardPage() {
  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Admin Analytics Dashboard
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Real-time analytics for developed websites, financial income details, and proposals.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" asChild>
            <Link href="/revenue">View Income Report</Link>
          </Button>
          <Button variant="primary" size="sm" className="gap-2" asChild>
            <Link href="/projects">
              <Plus className="h-4 w-4" /> Add New Website
            </Link>
          </Button>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Total Income */}
        <Card className="p-5 bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              Total Revenue Income
            </span>
            <div className="h-10 w-10 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
              <DollarSign className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">$248,500</div>
            <div className="flex items-center gap-1 mt-1 text-xs text-emerald-600 dark:text-emerald-400 font-medium">
              <TrendingUp className="h-3.5 w-3.5" />
              <span>+18.4% from last month</span>
            </div>
          </div>
        </Card>

        {/* Websites Developed */}
        <Card className="p-5 bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              Websites Developed
            </span>
            <div className="h-10 w-10 rounded-lg bg-brand-500/10 text-brand-600 dark:text-brand-400 flex items-center justify-center">
              <Globe className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">84</div>
            <div className="flex items-center gap-1 mt-1 text-xs text-brand-600 dark:text-brand-400 font-medium">
              <Plus className="h-3.5 w-3.5" />
              <span>+12 delivered this quarter</span>
            </div>
          </div>
        </Card>

        {/* Active Clients */}
        <Card className="p-5 bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              Active Clients
            </span>
            <div className="h-10 w-10 rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
              <Users className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">48</div>
            <div className="flex items-center gap-1 mt-1 text-xs text-indigo-600 dark:text-indigo-400 font-medium">
              <CheckCircle2 className="h-3.5 w-3.5" />
              <span>99.2% Client Retention</span>
            </div>
          </div>
        </Card>

        {/* Open Inquiries */}
        <Card className="p-5 bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              Open Proposals
            </span>
            <div className="h-10 w-10 rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center">
              <Clock className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">14</div>
            <div className="flex items-center gap-1 mt-1 text-xs text-amber-600 dark:text-amber-400 font-medium">
              <span>$105,000 Pipeline Value</span>
            </div>
          </div>
        </Card>
      </div>

      {/* Analytics Board Graphs */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Income & Profit Analytics Chart (2 Cols) */}
        <Card className="lg:col-span-2 p-6 bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">Income & Revenue Analytics Board</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">Monthly gross income vs net profit ($ USD)</p>
            </div>
            <Badge variant="brand">2026 Fiscal Year</Badge>
          </div>
          <IncomeChart />
        </Card>

        {/* Income Distribution by Category */}
        <Card className="p-6 bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">Income Sources</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">Revenue split by service line</p>
            </div>
            <PieIcon className="h-5 w-5 text-slate-400" />
          </div>
          <IncomeSourcesChart />
        </Card>
      </div>

      {/* Websites Developed Chart & Recent Developed Websites */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Websites Developed Volume Chart */}
        <Card className="p-6 bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">Websites Developed Analytics</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">Volume delivered per quarter by type</p>
            </div>
            <Badge variant="slate">Quarterly Growth</Badge>
          </div>
          <WebsitesChart />
        </Card>

        {/* Developed Websites Table */}
        <Card className="p-6 bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">Recently Developed Websites</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">Latest completed web projects and income values</p>
            </div>
            <Link href="/projects" className="text-xs font-semibold text-brand-600 dark:text-brand-400 hover:underline flex items-center gap-1">
              View All (84) <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 uppercase tracking-wider font-semibold">
                  <th className="pb-3 pr-4">Website Project</th>
                  <th className="pb-3 px-4">Client</th>
                  <th className="pb-3 px-4">Income</th>
                  <th className="pb-3 px-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 text-slate-700 dark:text-slate-300">
                {recentProjects.map((proj, idx) => (
                  <tr key={idx} className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors">
                    <td className="py-3 pr-4 font-semibold text-slate-900 dark:text-white">
                      <div>{proj.name}</div>
                      <div className="text-[10px] text-slate-400 font-normal">{proj.tech}</div>
                    </td>
                    <td className="py-3 px-4 text-slate-600 dark:text-slate-400">{proj.client}</td>
                    <td className="py-3 px-4 font-bold text-emerald-600 dark:text-emerald-400">{proj.income}</td>
                    <td className="py-3 px-4">
                      <Badge variant={proj.status === 'Live & Active' ? 'success' : 'brand'}>
                        {proj.status}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      {/* Recent Proposals / Inquiries Section */}
      <Card className="p-6 bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">Client Proposal Requests</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">Incoming inquiries for new web projects</p>
          </div>
          <Link href="/inquiries" className="text-xs font-semibold text-brand-600 dark:text-brand-400 hover:underline">
            Manage All Inquiries
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {recentInquiries.map((inq, i) => (
            <div key={i} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 space-y-2 hover:border-brand-500/40 transition-colors">
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-slate-900 dark:text-white">{inq.name}</span>
                <span className="text-[10px] text-slate-400">{inq.time}</span>
              </div>
              <div className="text-xs text-slate-600 dark:text-slate-400 font-medium">{inq.company} • {inq.category}</div>
              <div className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold pt-1">
                Budget: {inq.budget}
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
