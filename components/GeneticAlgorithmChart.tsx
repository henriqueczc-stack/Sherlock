"use client";

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { cn } from "@/lib/utils";

interface GeneticAlgorithmChartProps {
    data?: any[];
}

// Mock Data if none provided
const mockData = Array.from({ length: 50 }, (_, i) => ({
    generation: i + 1,
    fitness: 60 + Math.log(i + 1) * 8 + Math.random() * 2, // Logarithmic growth simulation
    accuracy: 70 + (i * 0.4),
}));

export function GeneticAlgorithmChart({ data = mockData }: GeneticAlgorithmChartProps) {
    return (
        <div className="w-full h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                    <defs>
                        <linearGradient id="colorFitness" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#16a34a" stopOpacity={0.8}/>
                            <stop offset="95%" stopColor="#16a34a" stopOpacity={0}/>
                        </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" opacity={0.1} vertical={false} />
                    <XAxis 
                        dataKey="generation" 
                        stroke="#64748b" 
                        fontSize={12} 
                        tickLine={false} 
                        axisLine={false} 
                        tickFormatter={(value) => `Gen ${value}`}
                    />
                    <YAxis 
                        stroke="#64748b" 
                        fontSize={12} 
                        tickLine={false} 
                        axisLine={false} 
                        tickFormatter={(value) => `${value}%`}
                        domain={[60, 100]}
                    />
                    <Tooltip 
                        contentStyle={{ backgroundColor: 'var(--card)', borderRadius: '8px', border: '1px solid var(--border)' }}
                        itemStyle={{ color: 'var(--foreground)' }}
                    />
                    <Area 
                        type="monotone" 
                        dataKey="fitness" 
                        stroke="#16a34a" 
                        fillOpacity={1} 
                        fill="url(#colorFitness)" 
                        name="Fitness do Modelo"
                    />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    );
}
