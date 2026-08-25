'use client';

import * as React from 'react';
import { 
  Globe, 
  Plus, 
  Search, 
  Filter, 
  ExternalLink, 
  Edit3, 
  Trash2,
  X
} from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';

interface WebsiteProject {
  id: string;
  name: string;
  url: string;
  client: string;
  category: string;
  income: number;
  completedDate: string;
  status: 'Live' | 'Development' | 'Maintenance';
  techStack: string[];
}

const initialProjects: WebsiteProject[] = [
  {
    id: 'proj-101',
    name: 'Global Banking Core Ledger',
    url: 'https://corebank.axivare-demo.com',
    client: 'FinTech Enterprise Inc',
    category: 'Custom Software',
    income: 45000,
    completedDate: '2026-03-01',
    status: 'Live',
    techStack: ['TypeScript', 'Node.js', 'PostgreSQL', 'Kafka'],
  },
  {
    id: 'proj-102',
    name: 'AI Medical Diagnostics Pipeline',
    url: 'https://healthai.axivare-demo.com',
    client: 'HealthTech Global',
    category: 'AI Solutions',
    income: 38000,
    completedDate: '2026-02-15',
    status: 'Live',
    techStack: ['Python', 'FastAPI', 'AWS', 'TensorFlow'],
  },
  {
    id: 'proj-103',
    name: 'Multi-Cloud Logistics Portal',
    url: 'https://logistics.axivare-demo.com',
    client: 'TransGlobal Supply Chain',
    category: 'Cloud Architecture',
    income: 29500,
    completedDate: '2026-03-10',
    status: 'Development',
    techStack: ['Next.js', 'Kubernetes', 'Docker', 'Go'],
  },
  {
    id: 'proj-104',
    name: 'OmniMarket E-Commerce Engine',
    url: 'https://omnimarket.store',
    client: 'OmniMarket Corp',
    category: 'SaaS Application',
    income: 22000,
    completedDate: '2026-01-28',
    status: 'Live',
    techStack: ['React', 'TailwindCSS', 'Stripe API', 'PostgreSQL'],
  },
  {
    id: 'proj-105',
    name: 'Cybersecurity Threat Detection',
    url: 'https://secguard.axivare-demo.com',
    client: 'ShieldSec Systems',
    category: 'Security Auditing',
    income: 31000,
    completedDate: '2025-11-14',
    status: 'Maintenance',
    techStack: ['TypeScript', 'Python', 'Rust', 'Docker'],
  },
  {
    id: 'proj-106',
    name: 'Quantum Analytics SaaS Dashboard',
    url: 'https://quantumanalytics.io',
    client: 'Quantum Dynamics',
    category: 'SaaS Application',
    income: 27500,
    completedDate: '2025-10-02',
    status: 'Live',
    techStack: ['Next.js', 'GraphQL', 'Prisma', 'TailwindCSS'],
  },
];

export default function AdminProjectsPage() {
  const [projects, setProjects] = React.useState<WebsiteProject[]>(initialProjects);
  const [search, setSearch] = React.useState('');
  const [selectedCategory, setSelectedCategory] = React.useState('All');
  const [showModal, setShowModal] = React.useState(false);

  // New Project Form State
  const [newName, setNewName] = React.useState('');
  const [newClient, setNewClient] = React.useState('');
  const [newCategory, setNewCategory] = React.useState('Custom Software');
  const [newIncome, setNewIncome] = React.useState('');
  const [newUrl, setNewUrl] = React.useState('');
  const [newTech, setNewTech] = React.useState('');

  const handleAddProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName || !newClient || !newIncome) return;

    const newProj: WebsiteProject = {
      id: `proj-${Date.now()}`,
      name: newName,
      client: newClient,
      category: newCategory,
      income: parseFloat(newIncome) || 0,
      url: newUrl || 'https://axivare-demo.com',
      completedDate: new Date().toISOString().split('T')[0],
      status: 'Live',
      techStack: newTech ? newTech.split(',').map(s => s.trim()) : ['Next.js', 'TypeScript'],
    };

    setProjects([newProj, ...projects]);
    setShowModal(false);
    setNewName('');
    setNewClient('');
    setNewIncome('');
    setNewUrl('');
    setNewTech('');
  };

  const handleDelete = (id: string) => {
    setProjects(projects.filter(p => p.id !== id));
  };

  const filteredProjects = projects.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.client.toLowerCase().includes(search.toLowerCase());
    const matchesCat = selectedCategory === 'All' || p.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  const totalIncome = projects.reduce((acc, p) => acc + p.income, 0);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Developed Websites & Projects Manager
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Track all websites built for clients, revenue earned per website, and project status.
          </p>
        </div>

        <Button variant="primary" className="gap-2" onClick={() => setShowModal(true)}>
          <Plus className="h-4 w-4" /> Add New Developed Website
        </Button>
      </div>

      {/* Stats Summary Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <Card className="p-4 bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase">Total Websites Built</div>
          <div className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1">{projects.length} Websites</div>
        </Card>

        <Card className="p-4 bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase">Live & Active</div>
          <div className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400 mt-1">
            {projects.filter(p => p.status === 'Live').length} Websites
          </div>
        </Card>

        <Card className="p-4 bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase">In Development</div>
          <div className="text-2xl font-extrabold text-brand-600 dark:text-brand-400 mt-1">
            {projects.filter(p => p.status === 'Development').length} Websites
          </div>
        </Card>

        <Card className="p-4 bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase">Total Website Income</div>
          <div className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400 mt-1">${totalIncome.toLocaleString()}</div>
        </Card>
      </div>

      {/* Filters & Search */}
      <Card className="p-4 bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="relative w-full sm:w-80">
          <Search className="h-4 w-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search website name or client..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full h-10 pl-9 pr-4 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs text-slate-900 dark:text-slate-100 placeholder:text-slate-400 border border-slate-200 dark:border-slate-700 focus:border-brand-500 focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <Filter className="h-4 w-4 text-slate-400" />
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="h-10 px-3 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 focus:outline-none"
          >
            <option value="All">All Categories</option>
            <option value="Custom Software">Custom Software</option>
            <option value="SaaS Application">SaaS Applications</option>
            <option value="AI Solutions">AI Solutions</option>
            <option value="Cloud Architecture">Cloud Architecture</option>
            <option value="Security Auditing">Security Auditing</option>
          </select>
        </div>
      </Card>

      {/* Developed Websites Table */}
      <Card className="p-6 bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 uppercase tracking-wider font-semibold">
                <th className="pb-3 pr-4">Website Project</th>
                <th className="pb-3 px-4">Client Name</th>
                <th className="pb-3 px-4">Category</th>
                <th className="pb-3 px-4">Income Generated</th>
                <th className="pb-3 px-4">Status</th>
                <th className="pb-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 text-slate-700 dark:text-slate-300">
              {filteredProjects.map((project) => (
                <tr key={project.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors">
                  <td className="py-4 pr-4">
                    <div className="font-bold text-slate-900 dark:text-white text-sm flex items-center gap-1.5">
                      <span>{project.name}</span>
                      <a href={project.url} target="_blank" rel="noreferrer" className="text-slate-400 hover:text-brand-500">
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </div>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {project.techStack.map((tech) => (
                        <span key={tech} className="text-[10px] bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 px-1.5 py-0.5 rounded">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="py-4 px-4 text-slate-600 dark:text-slate-400 font-medium">{project.client}</td>
                  <td className="py-4 px-4">
                    <Badge variant="brand">{project.category}</Badge>
                  </td>
                  <td className="py-4 px-4 font-bold text-emerald-600 dark:text-emerald-400 text-sm">
                    ${project.income.toLocaleString()}
                  </td>
                  <td className="py-4 px-4">
                    <Badge variant={project.status === 'Live' ? 'success' : project.status === 'Development' ? 'brand' : 'slate'}>
                      {project.status}
                    </Badge>
                  </td>
                  <td className="py-4 px-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0" aria-label="Edit project">
                        <Edit3 className="h-4 w-4 text-slate-500 hover:text-brand-500" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className="h-8 w-8 p-0 hover:bg-rose-500/10" 
                        aria-label="Delete project"
                        onClick={() => handleDelete(project.id)}
                      >
                        <Trash2 className="h-4 w-4 text-slate-500 hover:text-rose-500" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Modal for Adding New Website */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 max-w-lg w-full space-y-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">Add Developed Website Record</h3>
              <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-slate-600 dark:hover:text-white">
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleAddProject} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Website Project Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Apex FinTech Platform"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  className="w-full h-10 px-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Client Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Apex Global"
                    value={newClient}
                    onChange={(e) => setNewClient(e.target.value)}
                    className="w-full h-10 px-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Income Earned ($) *</label>
                  <input
                    type="number"
                    required
                    placeholder="35000"
                    value={newIncome}
                    onChange={(e) => setNewIncome(e.target.value)}
                    className="w-full h-10 px-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Category</label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    className="w-full h-10 px-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none"
                  >
                    <option value="Custom Software">Custom Software</option>
                    <option value="SaaS Application">SaaS Application</option>
                    <option value="AI Solutions">AI Solutions</option>
                    <option value="Cloud Architecture">Cloud Architecture</option>
                    <option value="Security Auditing">Security Auditing</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Website URL</label>
                  <input
                    type="text"
                    placeholder="https://clientwebsite.com"
                    value={newUrl}
                    onChange={(e) => setNewUrl(e.target.value)}
                    className="w-full h-10 px-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">Technologies (Comma separated)</label>
                <input
                  type="text"
                  placeholder="Next.js, React, Node.js, PostgreSQL"
                  value={newTech}
                  onChange={(e) => setNewTech(e.target.value)}
                  className="w-full h-10 px-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <Button type="button" variant="ghost" onClick={() => setShowModal(false)}>Cancel</Button>
                <Button type="submit" variant="primary">Save Website Project</Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
