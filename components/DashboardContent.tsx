"use client";

import { useState } from "react";
import { ArrowUpRight, ArrowDownRight, TrendingUp, Users, AlertTriangle, CheckCircle2 } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Area, AreaChart, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { motion } from "framer-motion";
import PriorityStudentsList from "./PriorityStudentsList";

interface DashboardContentProps {
  stats: {
    totalStudents: number;
    riskHigh: number;
    riskMedium: number;
    riskLow: number;
  };
  topRisks: any[];
}

export default function DashboardContent({ stats, topRisks }: DashboardContentProps) {
  const [period, setPeriod] = useState<"7days" | "30days" | "3months">("7days");

  // Generate chart data based on selected period
  const getChartData = () => {
    if (period === "7days") {
      return [
        { date: "Jun 23", risco: 45, medio: 120, baixo: 180 },
        { date: "Jun 24", risco: 52, medio: 115, baixo: 175 },
        { date: "Jun 25", risco: 48, medio: 125, baixo: 182 },
        { date: "Jun 26", risco: 61, medio: 118, baixo: 178 },
        { date: "Jun 27", risco: 55, medio: 122, baixo: 185 },
        { date: "Jun 28", risco: 58, medio: 128, baixo: 190 },
        { date: "Jun 29", risco: stats.riskHigh, medio: stats.riskMedium, baixo: stats.riskLow },
      ];
    } else if (period === "30days") {
      return [
        { date: "Sem 1", risco: 42, medio: 125, baixo: 185 },
        { date: "Sem 2", risco: 48, medio: 120, baixo: 180 },
        { date: "Sem 3", risco: 55, medio: 115, baixo: 175 },
        { date: "Sem 4", risco: stats.riskHigh, medio: stats.riskMedium, baixo: stats.riskLow },
      ];
    } else {
      // 3 months
      return [
        { date: "Abr", risco: 35, medio: 130, baixo: 195 },
        { date: "Mai", risco: 42, medio: 125, baixo: 188 },
        { date: "Jun", risco: stats.riskHigh, medio: stats.riskMedium, baixo: stats.riskLow },
      ];
    }
  };

  const chartData = getChartData();

  const getPeriodLabel = () => {
    switch (period) {
      case "7days":
        return "últimos 7 dias";
      case "30days":
        return "últimos 30 dias";
      case "3months":
        return "últimos 3 meses";
    }
  };

  const metrics = [
    {
      title: "Total de Alunos",
      value: stats.totalStudents.toLocaleString(),
      change: "+12.5%",
      trend: "up",
      description: "Crescimento este mês",
      icon: Users,
    },
    {
      title: "Alunos em Risco",
      value: stats.riskHigh.toString(),
      change: "-20%",
      trend: "down",
      description: "Redução precisa atenção",
      icon: AlertTriangle,
    },
    {
      title: "Taxa de Retenção",
      value: `${(((stats.totalStudents - stats.riskHigh) / stats.totalStudents) * 100).toFixed(1)}%`,
      change: "+12.5%",
      trend: "up",
      description: "Engajamento acima da meta",
      icon: CheckCircle2,
    },
    {
      title: "Taxa de Crescimento",
      value: "4.5%",
      change: "+4.5%",
      trend: "up",
      description: "Atende projeções",
      icon: TrendingUp,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
        <p className="text-muted-foreground mt-1">
          Visão geral dos indicadores de risco e evasão
        </p>
      </div>

      {/* Metrics Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {metrics.map((metric, index) => (
          <motion.div
            key={metric.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{metric.title}</CardTitle>
                <metric.icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{metric.value}</div>
                <div className="flex items-center gap-1 text-xs mt-1">
                  {metric.trend === "up" ? (
                    <ArrowUpRight className="h-3 w-3 text-green-600" />
                  ) : (
                    <ArrowDownRight className="h-3 w-3 text-red-600" />
                  )}
                  <span className={metric.trend === "up" ? "text-green-600" : "text-red-600"}>
                    {metric.change}
                  </span>
                  <span className="text-muted-foreground">{metric.description}</span>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Area Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Distribuição de Alunos</CardTitle>
                <CardDescription>Total dos {getPeriodLabel()}</CardDescription>
              </div>
              <Tabs value={period} onValueChange={(v) => setPeriod(v as "7days" | "30days" | "3months")} className="w-auto">
                <TabsList>
                  <TabsTrigger value="3months">Últimos 3 meses</TabsTrigger>
                  <TabsTrigger value="30days">Últimos 30 dias</TabsTrigger>
                  <TabsTrigger value="7days">Últimos 7 dias</TabsTrigger>
                </TabsList>
              </Tabs>
            </div>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData} key={period}>
                  <defs>
                    <linearGradient id="colorRisco" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="colorMedio" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="colorBaixo" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis 
                    dataKey="date" 
                    className="text-xs"
                    tick={{ fill: 'hsl(var(--muted-foreground))' }}
                  />
                  <YAxis 
                    className="text-xs"
                    tick={{ fill: 'hsl(var(--muted-foreground))' }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'hsl(var(--card))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px',
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="baixo"
                    stackId="1"
                    stroke="#10b981"
                    fill="url(#colorBaixo)"
                    name="Baixo Risco"
                  />
                  <Area
                    type="monotone"
                    dataKey="medio"
                    stackId="1"
                    stroke="#f59e0b"
                    fill="url(#colorMedio)"
                    name="Médio Risco"
                  />
                  <Area
                    type="monotone"
                    dataKey="risco"
                    stackId="1"
                    stroke="#ef4444"
                    fill="url(#colorRisco)"
                    name="Alto Risco"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Students Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
      >
        <PriorityStudentsList students={topRisks} />
      </motion.div>
    </div>
  );
}
