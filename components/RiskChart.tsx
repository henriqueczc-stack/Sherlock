"use client";

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts";

const COLORS = {
  "Baixo Risco": "#07401A", // Musgo (Safe/Growth - Darker for Light Mode contrast)
  "Médio Risco": "#D0EC19", // Ne-On (Attention)
  "Alto Risco": "#ef4444"   // Red (Critical)
};

interface RiskChartProps {
  data: { name: string; value: number; color: string }[];
}

export function RiskChart({ data }: RiskChartProps) {
  return (
    <div className="w-full h-[300px]">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={100}
            paddingAngle={5}
            dataKey="value"
            stroke="none"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip 
            contentStyle={{ 
              backgroundColor: '#0f172a', 
              borderColor: 'rgba(255,255,255,0.1)',
              borderRadius: '0.75rem',
              color: '#fff'
            }}
            itemStyle={{ color: '#fff' }}
          />
          <Legend verticalAlign="bottom" height={36} iconType="circle" />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
