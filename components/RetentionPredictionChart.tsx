"use client";

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine, Cell } from 'recharts';

interface RetentionChartProps {
    data?: any[];
}

// Mock Data
const retentionData = [
  { month: 'Jan', rate: 92, type: 'real' },
  { month: 'Fev', rate: 91, type: 'real' },
  { month: 'Mar', rate: 94, type: 'real' },
  { month: 'Abr', rate: 93, type: 'real' },
  { month: 'Mai', rate: 95, type: 'real' },
  { month: 'Jun', rate: 96, type: 'predicted' },
  { month: 'Jul', rate: 97, type: 'predicted' },
  { month: 'Ago', rate: 98, type: 'predicted' },
];

export function RetentionPredictionChart({ data = retentionData }: RetentionChartProps) {
    return (
        <div className="w-full h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" opacity={0.1} vertical={false} />
                    <XAxis 
                        dataKey="month" 
                        stroke="#64748b" 
                        fontSize={12} 
                        tickLine={false} 
                        axisLine={false} 
                    />
                    <YAxis 
                        stroke="#64748b" 
                        fontSize={12} 
                        tickLine={false} 
                        axisLine={false} 
                        tickFormatter={(value) => `${value}%`}
                        domain={[80, 100]}
                    />
                    <Tooltip 
                        cursor={{ fill: 'var(--muted)' }}
                        contentStyle={{ backgroundColor: 'var(--card)', borderRadius: '8px', border: '1px solid var(--border)' }}
                        itemStyle={{ color: 'var(--foreground)' }}
                    />
                    <ReferenceLine x="Mai" stroke="var(--primary)" strokeDasharray="3 3" label={{ position: 'top', value: 'Hoje', fill: 'var(--foreground)', fontSize: 10 }} />
                    <Bar dataKey="rate" radius={[4, 4, 0, 0]}>
                        {data.map((entry, index) => (
                            <Cell 
                                key={`cell-${index}`} 
                                fill={entry.type === 'real' ? 'var(--primary)' : 'var(--accent)'} 
                                fillOpacity={entry.type === 'real' ? 1 : 0.6}
                            />
                        ))}
                    </Bar>
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
}
