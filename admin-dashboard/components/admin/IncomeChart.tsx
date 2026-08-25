'use client';

import * as React from 'react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { useTheme } from '@/hooks/useTheme';

const data = [
  { month: 'Jan', income: 18500, expenses: 6200, profit: 12300 },
  { month: 'Feb', income: 22400, expenses: 7100, profit: 15300 },
  { month: 'Mar', income: 29800, expenses: 8400, profit: 21400 },
  { month: 'Apr', income: 26500, expenses: 7900, profit: 18600 },
  { month: 'May', income: 34200, expenses: 9500, profit: 24700 },
  { month: 'Jun', income: 41000, expenses: 11200, profit: 29800 },
  { month: 'Jul', income: 38900, expenses: 10800, profit: 28100 },
  { month: 'Aug', income: 45600, expenses: 12400, profit: 33200 },
];

export function IncomeChart() {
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
        <AreaChart data={data} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
          <defs>
            <linearGradient id="incomeGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#0c8ef2" stopOpacity={0.4} />
              <stop offset="95%" stopColor="#0c8ef2" stopOpacity={0.0} />
            </linearGradient>
            <linearGradient id="profitGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#10b981" stopOpacity={0.4} />
              <stop offset="95%" stopColor="#10b981" stopOpacity={0.0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
          <XAxis dataKey="month" stroke={textColor} fontSize={12} tickLine={false} />
          <YAxis 
            stroke={textColor} 
            fontSize={12} 
            tickLine={false} 
            tickFormatter={(val) => `$${val / 1000}k`}
          />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: isDark ? '#0f172a' : '#ffffff', 
              borderColor: isDark ? '#334155' : '#cbd5e1',
              borderRadius: '8px',
              color: isDark ? '#f8fafc' : '#0f172a',
              boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'
            }}
            formatter={(value: number) => [`$${value.toLocaleString()}`, '']}
          />
          <Area 
            type="monotone" 
            dataKey="income" 
            name="Gross Income" 
            stroke="#0c8ef2" 
            strokeWidth={3} 
            fillOpacity={1} 
            fill="url(#incomeGradient)" 
          />
          <Area 
            type="monotone" 
            dataKey="profit" 
            name="Net Profit" 
            stroke="#10b981" 
            strokeWidth={2} 
            fillOpacity={1} 
            fill="url(#profitGradient)" 
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
