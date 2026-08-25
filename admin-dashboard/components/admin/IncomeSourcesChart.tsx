'use client';

import * as React from 'react';
import { 
  PieChart, 
  Pie, 
  Cell, 
  Tooltip, 
  Legend, 
  ResponsiveContainer 
} from 'recharts';
import { useTheme } from '@/hooks/useTheme';

const data = [
  { name: 'Custom Software', value: 112000, color: '#0c8ef2' },
  { name: 'AI Solutions', value: 68500, color: '#10b981' },
  { name: 'Cloud Architecture', value: 46000, color: '#6366f1' },
  { name: 'Security Auditing', value: 22000, color: '#f59e0b' },
];

export function IncomeSourcesChart() {
  const { isDark } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div className="h-64 w-full bg-slate-100 dark:bg-slate-800/40 rounded-lg animate-pulse" />;
  }

  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={85}
            paddingAngle={5}
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip 
            contentStyle={{ 
              backgroundColor: isDark ? '#0f172a' : '#ffffff', 
              borderColor: isDark ? '#334155' : '#cbd5e1',
              borderRadius: '8px',
              color: isDark ? '#f8fafc' : '#0f172a',
            }}
            formatter={(value: number) => [`$${value.toLocaleString()}`, 'Income']}
          />
          <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
