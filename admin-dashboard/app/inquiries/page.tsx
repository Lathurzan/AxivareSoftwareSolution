'use client';

import * as React from 'react';
import { 
  MessageSquare, 
  Search, 
  Filter, 
  Clock, 
  CheckCircle2, 
  Mail, 
  Phone, 
  Building 
} from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';

interface Inquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  category: string;
  budget: string;
  message: string;
  status: 'New' | 'Contacted' | 'Proposal Sent' | 'Converted';
  date: string;
}

const inquiriesData: Inquiry[] = [
  {
    id: 'inq-01',
    name: 'Sarah Jenkins',
    email: 'sjenkins@apexrobotics.io',
    phone: '+1 (555) 234-8901',
    company: 'Apex Robotics',
    category: 'AI Solutions',
    budget: '$30,000 - $50,000',
    message: 'We are seeking an enterprise AI partner to develop an autonomous workflow engine for industrial robotics telemetry.',
    status: 'New',
    date: '2026-08-19 18:30',
  },
  {
    id: 'inq-02',
    name: 'David Chen',
    email: 'dchen@quantumpay.com',
    phone: '+1 (555) 987-1234',
    company: 'Quantum Pay Inc',
    category: 'Custom Software',
    budget: '$50,000+',
    message: 'Looking to re-architect our legacy payment processing gateway into a high-throughput microservices architecture handling 100k TPS.',
    status: 'Proposal Sent',
    date: '2026-08-19 15:10',
  },
  {
    id: 'inq-03',
    name: 'Michael Vance',
    email: 'mvance@cloudscale.net',
    phone: '+1 (555) 456-7890',
    company: 'CloudScale Systems',
    category: 'Cloud Architecture',
    budget: '$20,000 - $35,000',
    message: 'We require Kubernetes multi-region failover automation and Terraform IaC setup across AWS and Azure.',
    status: 'Contacted',
    date: '2026-08-18 11:45',
  },
  {
    id: 'inq-04',
    name: 'Elena Rostova',
    email: 'erostova@healthtechglobal.org',
    phone: '+1 (555) 321-6540',
    company: 'HealthTech Global',
    category: 'Security Auditing',
    budget: '$15,000 - $25,000',
    message: 'Need full HIPAA zero-trust penetration testing and static code security analysis for our upcoming v3 release.',
    status: 'Converted',
    date: '2026-08-15 09:20',
  },
];

export default function AdminInquiriesPage() {
  const [inquiries, setInquiries] = React.useState<Inquiry[]>(inquiriesData);
  const [search, setSearch] = React.useState('');
  const [statusFilter, setStatusFilter] = React.useState('All');

  const filteredInquiries = inquiries.filter((inq) => {
    const matchesSearch = inq.name.toLowerCase().includes(search.toLowerCase()) || inq.company.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'All' || inq.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleStatusChange = (id: string, newStatus: Inquiry['status']) => {
    setInquiries(inquiries.map(i => i.id === id ? { ...i, status: newStatus } : i));
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Client Inquiries & Proposals
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Review incoming consultation requests, budget ranges, and project proposal statuses.
          </p>
        </div>

        <Badge variant="brand" className="px-3 py-1 text-xs">
          {inquiries.filter(i => i.status === 'New').length} New Proposals Pending
        </Badge>
      </div>

      {/* Search & Filter Bar */}
      <Card className="p-4 bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="relative w-full sm:w-80">
          <Search className="h-4 w-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search prospect name, company, email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full h-10 pl-9 pr-4 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs text-slate-900 dark:text-slate-100 placeholder:text-slate-400 border border-slate-200 dark:border-slate-700 focus:border-brand-500 focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <Filter className="h-4 w-4 text-slate-400" />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="h-10 px-3 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 focus:outline-none"
          >
            <option value="All">All Statuses</option>
            <option value="New">New</option>
            <option value="Contacted">Contacted</option>
            <option value="Proposal Sent">Proposal Sent</option>
            <option value="Converted">Converted</option>
          </select>
        </div>
      </Card>

      {/* Inquiries Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredInquiries.map((inquiry) => (
          <Card key={inquiry.id} className="p-6 bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 space-y-4">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <span>{inquiry.name}</span>
                  <Badge variant={inquiry.status === 'New' ? 'amber' : inquiry.status === 'Converted' ? 'success' : 'brand'}>
                    {inquiry.status}
                  </Badge>
                </h3>
                <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-2 mt-1">
                  <span className="flex items-center gap-1"><Building className="h-3.5 w-3.5" /> {inquiry.company}</span>
                  <span>•</span>
                  <span>{inquiry.date}</span>
                </div>
              </div>

              <div className="text-right">
                <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
                  {inquiry.budget}
                </span>
              </div>
            </div>

            <div className="p-3.5 rounded-lg bg-slate-50 dark:bg-slate-800/50 text-xs text-slate-700 dark:text-slate-300 leading-relaxed border border-slate-200 dark:border-slate-800">
              "{inquiry.message}"
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-slate-100 dark:border-slate-800 text-xs">
              <div className="flex items-center gap-4 text-slate-500 dark:text-slate-400">
                <a href={`mailto:${inquiry.email}`} className="flex items-center gap-1 hover:text-brand-500">
                  <Mail className="h-3.5 w-3.5" /> {inquiry.email}
                </a>
                <span className="flex items-center gap-1">
                  <Phone className="h-3.5 w-3.5" /> {inquiry.phone}
                </span>
              </div>

              <div className="flex items-center gap-2">
                {inquiry.status !== 'Converted' && (
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => handleStatusChange(inquiry.id, 'Converted')}
                  >
                    Mark Converted
                  </Button>
                )}
                <Button 
                  variant="primary" 
                  size="sm"
                  onClick={() => handleStatusChange(inquiry.id, 'Proposal Sent')}
                >
                  Send Proposal
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
