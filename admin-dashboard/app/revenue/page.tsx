import Link from 'next/link';
import { 
  DollarSign, 
  TrendingUp, 
  CreditCard, 
  ArrowUpRight, 
  Download, 
  CheckCircle2, 
  Clock, 
  PieChart as PieIcon 
} from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { IncomeChart } from '@/components/admin/IncomeChart';
import { IncomeSourcesChart } from '@/components/admin/IncomeSourcesChart';

const transactionsData = [
  {
    id: 'INV-2026-081',
    client: 'FinTech Enterprise Inc',
    project: 'Global Core Banking Ledger',
    date: '2026-03-01',
    amount: 45000,
    status: 'Paid',
    method: 'Wire Transfer',
  },
  {
    id: 'INV-2026-080',
    client: 'HealthTech Global',
    project: 'AI Medical Diagnostics Pipeline',
    date: '2026-02-15',
    amount: 38000,
    status: 'Paid',
    method: 'ACH Transfer',
  },
  {
    id: 'INV-2026-079',
    client: 'TransGlobal Supply Chain',
    project: 'Multi-Cloud Logistics Portal',
    date: '2026-03-05',
    amount: 14750,
    status: 'Pending',
    method: 'Corporate Card',
  },
  {
    id: 'INV-2026-078',
    client: 'OmniMarket Corp',
    project: 'OmniMarket E-Commerce Engine',
    date: '2026-01-28',
    amount: 22000,
    status: 'Paid',
    method: 'Wire Transfer',
  },
  {
    id: 'INV-2026-077',
    client: 'ShieldSec Systems',
    project: 'Cybersecurity Threat Detection',
    date: '2025-11-14',
    amount: 31000,
    status: 'Paid',
    method: 'ACH Transfer',
  },
];

export default function AdminRevenuePage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Income Details & Financial Analytics
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Comprehensive financial breakdown of revenue generated from developed website projects.
          </p>
        </div>

        <Button variant="outline" className="gap-2">
          <Download className="h-4 w-4" /> Export Financial Statement (.CSV)
        </Button>
      </div>

      {/* Financial KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="p-5 bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase">Gross Income YTD</div>
          <div className="text-3xl font-extrabold text-slate-900 dark:text-white mt-2">$248,500</div>
          <div className="flex items-center gap-1 text-xs text-emerald-600 dark:text-emerald-400 mt-1 font-medium">
            <TrendingUp className="h-3.5 w-3.5" /> +24.8% YoY growth
          </div>
        </Card>

        <Card className="p-5 bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase">Monthly Recurring Revenue (MRR)</div>
          <div className="text-3xl font-extrabold text-slate-900 dark:text-white mt-2">$42,800</div>
          <div className="text-xs text-brand-600 dark:text-brand-400 mt-1 font-medium">SLA & Maintenance Contracts</div>
        </Card>

        <Card className="p-5 bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase">Avg Website Deal Size</div>
          <div className="text-3xl font-extrabold text-slate-900 dark:text-white mt-2">$29,583</div>
          <div className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-medium">Per Enterprise Project</div>
        </Card>

        <Card className="p-5 bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase">Pending Invoices</div>
          <div className="text-3xl font-extrabold text-amber-600 dark:text-amber-400 mt-2">$34,000</div>
          <div className="text-xs text-amber-600 dark:text-amber-400 mt-1 font-medium">3 Invoices Milestone Due</div>
        </Card>
      </div>

      {/* Analytics Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 p-6 bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">Monthly Income Growth Trends</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">Comparing gross client payments vs net profit</p>
            </div>
            <Badge variant="brand">2026 Fiscal Year</Badge>
          </div>
          <IncomeChart />
        </Card>

        <Card className="p-6 bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">Income by Service Line</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">Revenue contribution per category</p>
            </div>
            <PieIcon className="h-5 w-5 text-slate-400" />
          </div>
          <IncomeSourcesChart />
        </Card>
      </div>

      {/* Invoices & Transactions Table */}
      <Card className="p-6 bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">Recent Financial Invoices & Payments</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">Client payments for developed web applications</p>
          </div>
          <Badge variant="slate">Verified Payments</Badge>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 uppercase tracking-wider font-semibold">
                <th className="pb-3 pr-4">Invoice ID</th>
                <th className="pb-3 px-4">Client & Project</th>
                <th className="pb-3 px-4">Payment Method</th>
                <th className="pb-3 px-4">Amount ($)</th>
                <th className="pb-3 px-4">Payment Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 text-slate-700 dark:text-slate-300">
              {transactionsData.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors">
                  <td className="py-4 pr-4 font-mono font-bold text-slate-900 dark:text-white">{item.id}</td>
                  <td className="py-4 px-4">
                    <div className="font-semibold text-slate-900 dark:text-white">{item.client}</div>
                    <div className="text-[10px] text-slate-500 dark:text-slate-400">{item.project}</div>
                  </td>
                  <td className="py-4 px-4 text-slate-600 dark:text-slate-400 font-medium">{item.method}</td>
                  <td className="py-4 px-4 font-extrabold text-emerald-600 dark:text-emerald-400 text-sm">
                    ${item.amount.toLocaleString()}
                  </td>
                  <td className="py-4 px-4">
                    <Badge variant={item.status === 'Paid' ? 'success' : 'amber'}>
                      {item.status}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
