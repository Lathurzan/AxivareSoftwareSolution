'use client';

import * as React from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer 
} from 'recharts';
import { useTheme } from '@/hooks/useTheme';

const data = [
  { quarter: 'Q1 2025', enterprise: 4, saas: 6, ai: 2 },
  { quarter: 'Q2 2025', enterprise: 6, saas: 8, ai: 4 },
  { quarter: 'Q3 2025', enterprise: 5, saas: 10, ai: 7 },
  { quarter: 'Q4 2025', enterprise: 8, saas: 12, ai: 9 },
  { quarter: 'Q1 2026', enterprise: 10, saas: 15, ai: 12 },
  { quarter: 'Q2 2026', enterprise: 12, saas: 18, ai: 16 },
];

export function WebsitesChart() {
  const { isDark } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div className="h-72 w-full bg-slate-100 dark:bg-slate-800/40 rounded-lg animate-pulse" />;
  }

  const textColor = isDark ? '#94a3b8' : '#64748b';
  const gridColor = isDark ? '#334155' : '#e2e8f0';

  return (
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 10, right: 10, left: -15, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
          <XAxis dataKey="quarter" stroke={textColor} fontSize={12} tickLine={false} />
          <YAxis stroke={textColor} fontSize={12} tickLine={false} />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: isDark ? '#0f172a' : '#ffffff', 
              borderColor: isDark ? '#334155' : '#cbd5e1',
              borderRadius: '8px',
              color: isDark ? '#f8fafc' : '#0f172a',
            }}
          />
          <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
          <Bar dataKey="enterprise" name="Enterprise Platforms" fill="#0c8ef2" radius={[4, 4, 0, 0]} />
          <Bar dataKey="saas" name="SaaS Applications" fill="#6366f1" radius={[4, 4, 0, 0]} />
          <Bar dataKey="ai" name="AI Platforms" fill="#10b981" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
