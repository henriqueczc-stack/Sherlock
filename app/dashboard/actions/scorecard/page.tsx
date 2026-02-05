"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Progress } from "@/components/ui/progress";
import { 
  DollarSign, 
  Users, 
  TrendingUp, 
  Clock, 
  CheckCircle2, 
  AlertTriangle,
  Flag,
  Calendar,
  Target,
  ArrowUpRight,
  ArrowDownRight,
  BarChart3
} from "lucide-react";
import { motion } from "framer-motion";

export default function ScorecardPage() {
  const [selectedView, setSelectedView] = useState<"overview" | "timeline" | "financials">("overview");

  // Mock data - Ações e seus impactos
  const actions = [
    {
      id: 1,
      grupo: "Engajamento Acadêmico",
      nome: "Tutoria Personalizada",
      responsavel: "Prof. Maria Silva",
      alunosAlvo: 25,
      alunosAtendidos: 18,
      custoTotal: 15000,
      custoRealizado: 10800,
      impactoFinanceiro: 180000, // Valor preservado
      status: "Em Andamento",
      prioridade: "Alta",
      dataInicio: "2024-01-15",
      dataFim: "2024-06-30",
      progresso: 72,
      bandeira: "green",
      funil: {
        identificados: 25,
        contatados: 22,
        emAtendimento: 18,
        retidos: 12,
        concluidos: 8
      }
    },
    {
      id: 2,
      grupo: "Suporte Financeiro",
      nome: "Programa de Bolsas",
      responsavel: "Coord. João Santos",
      alunosAlvo: 40,
      alunosAtendidos: 35,
      custoTotal: 120000,
      custoRealizado: 105000,
      impactoFinanceiro: 480000,
      status: "Em Andamento",
      prioridade: "Crítica",
      dataInicio: "2024-02-01",
      dataFim: "2024-12-31",
      progresso: 87,
      bandeira: "green",
      funil: {
        identificados: 40,
        contatados: 38,
        emAtendimento: 35,
        retidos: 28,
        concluidos: 15
      }
    },
    {
      id: 3,
      grupo: "Engajamento Acadêmico",
      nome: "Monitoria de Reforço",
      responsavel: "Prof. Carlos Lima",
      alunosAlvo: 30,
      alunosAtendidos: 15,
      custoTotal: 25000,
      custoRealizado: 12500,
      impactoFinanceiro: 216000,
      status: "Atrasado",
      prioridade: "Média",
      dataInicio: "2024-01-20",
      dataFim: "2024-05-30",
      progresso: 50,
      bandeira: "yellow",
      funil: {
        identificados: 30,
        contatados: 25,
        emAtendimento: 15,
        retidos: 8,
        concluidos: 3
      }
    },
    {
      id: 4,
      grupo: "Suporte Psicológico",
      nome: "Atendimento Psicopedagógico",
      responsavel: "Psic. Ana Costa",
      alunosAlvo: 20,
      alunosAtendidos: 8,
      custoTotal: 18000,
      custoRealizado: 7200,
      impactoFinanceiro: 144000,
      status: "Crítico",
      prioridade: "Alta",
      dataInicio: "2024-03-01",
      dataFim: "2024-07-31",
      progresso: 40,
      bandeira: "red",
      funil: {
        identificados: 20,
        contatados: 15,
        emAtendimento: 8,
        retidos: 4,
        concluidos: 1
      }
    },
  ];

  // Cálculos agregados
  const totalActions = actions.length;
  const totalStudents = actions.reduce((sum, a) => sum + a.alunosAlvo, 0);
  const totalAttended = actions.reduce((sum, a) => sum + a.alunosAtendidos, 0);
  const totalCost = actions.reduce((sum, a) => sum + a.custoTotal, 0);
  const totalSpent = actions.reduce((sum, a) => sum + a.custoRealizado, 0);
  const totalImpact = actions.reduce((sum, a) => sum + a.impactoFinanceiro, 0);
  const totalRetained = actions.reduce((sum, a) => sum + a.funil.retidos, 0);
  const totalCompleted = actions.reduce((sum, a) => sum + a.funil.concluidos, 0);

  const getBandeiraBadge = (bandeira: string) => {
    const variants = {
      green: { variant: "default" as const, label: "No Prazo", icon: CheckCircle2, color: "text-green-600" },
      yellow: { variant: "secondary" as const, label: "Atenção", icon: AlertTriangle, color: "text-yellow-600" },
      red: { variant: "destructive" as const, label: "Crítico", icon: Flag, color: "text-red-600" },
    };
    return variants[bandeira as keyof typeof variants] || variants.green;
  };

  const getPrioridadeBadge = (prioridade: string) => {
    if (prioridade === "Crítica") return "destructive";
    if (prioridade === "Alta") return "default";
    if (prioridade === "Média") return "secondary";
    return "outline";
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Scorecard de Ações</h2>
        <p className="text-muted-foreground mt-1">
          Monitoramento completo de atividades, impactos e funil de retenção
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0 }}>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total de Ações</CardTitle>
              <Target className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalActions}</div>
              <p className="text-xs text-muted-foreground">
                {totalAttended}/{totalStudents} alunos atendidos
              </p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Custo Total</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">R$ {(totalCost / 1000).toFixed(0)}K</div>
              <p className="text-xs text-muted-foreground">
                R$ {(totalSpent / 1000).toFixed(0)}K realizado ({((totalSpent / totalCost) * 100).toFixed(0)}%)
              </p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Impacto Financeiro</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">R$ {(totalImpact / 1000).toFixed(0)}K</div>
              <p className="text-xs text-green-600 flex items-center gap-1">
                <ArrowUpRight className="h-3 w-3" />
                Receita preservada
              </p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Taxa de Retenção</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{((totalRetained / totalStudents) * 100).toFixed(0)}%</div>
              <p className="text-xs text-muted-foreground">
                {totalRetained} de {totalStudents} alunos retidos
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Tabs Navigation */}
      <Tabs value={selectedView} onValueChange={(v) => setSelectedView(v as any)}>
        <TabsList>
          <TabsTrigger value="overview">Visão Geral</TabsTrigger>
          <TabsTrigger value="timeline">Timeline</TabsTrigger>
          <TabsTrigger value="financials">Financeiro</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Portfólio de Ações</CardTitle>
              <CardDescription>
                Acompanhamento detalhado de todas as ações de retenção
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Grupo</TableHead>
                    <TableHead>Nome da Ação</TableHead>
                    <TableHead>Responsável</TableHead>
                    <TableHead className="text-right">Alunos</TableHead>
                    <TableHead className="text-right">Progresso</TableHead>
                    <TableHead>Bandeira</TableHead>
                    <TableHead>Prioridade</TableHead>
                    <TableHead className="text-right">Impacto (R$)</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {actions.map((action) => {
                    const bandeira = getBandeiraBadge(action.bandeira);
                    return (
                      <TableRow key={action.id}>
                        <TableCell className="font-medium">{action.grupo}</TableCell>
                        <TableCell>{action.nome}</TableCell>
                        <TableCell className="text-muted-foreground">{action.responsavel}</TableCell>
                        <TableCell className="text-right">
                          <span className="font-mono">{action.alunosAtendidos}/{action.alunosAlvo}</span>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex items-center gap-2">
                            <Progress value={action.progresso} className="w-16" />
                            <span className="text-xs font-medium">{action.progresso}%</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant={bandeira.variant} className="gap-1">
                            <bandeira.icon className="h-3 w-3" />
                            {bandeira.label}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge variant={getPrioridadeBadge(action.prioridade)}>
                            {action.prioridade}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right font-mono">
                          {(action.impactoFinanceiro / 1000).toFixed(0)}K
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {/* Funil de Retenção */}
          <Card>
            <CardHeader>
              <CardTitle>Funil de Retenção Consolidado</CardTitle>
              <CardDescription>
                Acompanhamento do fluxo de alunos em cada etapa
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { label: "Identificados", value: actions.reduce((s, a) => s + a.funil.identificados, 0), color: "bg-blue-500" },
                  { label: "Contatados", value: actions.reduce((s, a) => s + a.funil.contatados, 0), color: "bg-purple-500" },
                  { label: "Em Atendimento", value: actions.reduce((s, a) => s + a.funil.emAtendimento, 0), color: "bg-yellow-500" },
                  { label: "Retidos", value: actions.reduce((s, a) => s + a.funil.retidos, 0), color: "bg-green-500" },
                  { label: "Concluídos", value: actions.reduce((s, a) => s + a.funil.concluidos, 0), color: "bg-emerald-600" },
                ].map((stage, idx) => {
                  const maxValue = actions.reduce((s, a) => s + a.funil.identificados, 0);
                  const percentage = (stage.value / maxValue) * 100;
                  
                  return (
                    <div key={stage.label} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">{stage.label}</span>
                        <span className="text-sm text-muted-foreground">
                          {stage.value} alunos ({percentage.toFixed(0)}%)
                        </span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-3 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${percentage}%` }}
                          transition={{ delay: idx * 0.1, duration: 0.5 }}
                          className={`h-full ${stage.color}`}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Timeline Tab */}
        <TabsContent value="timeline" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Timeline de Ações</CardTitle>
              <CardDescription>
                Cronograma e prazos das atividades
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {actions.map((action) => {
                  const bandeira = getBandeiraBadge(action.bandeira);
                  const diasRestantes = Math.ceil((new Date(action.dataFim).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
                  
                  return (
                    <div key={action.id} className="flex items-start gap-4 p-4 rounded-lg border border-border hover:bg-muted/50 transition-colors">
                      <div className={`mt-1 ${bandeira.color}`}>
                        <bandeira.icon className="h-5 w-5" />
                      </div>
                      <div className="flex-1 space-y-2">
                        <div className="flex items-start justify-between">
                          <div>
                            <h4 className="font-semibold">{action.nome}</h4>
                            <p className="text-sm text-muted-foreground">{action.grupo}</p>
                          </div>
                          <Badge variant={bandeira.variant}>{bandeira.label}</Badge>
                        </div>
                        <div className="grid grid-cols-3 gap-4 text-sm">
                          <div className="flex items-center gap-2">
                            <Calendar className="h-4 w-4 text-muted-foreground" />
                            <span className="text-muted-foreground">
                              {new Date(action.dataInicio).toLocaleDateString('pt-BR')} - {new Date(action.dataFim).toLocaleDateString('pt-BR')}
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Clock className="h-4 w-4 text-muted-foreground" />
                            <span className={diasRestantes < 30 ? "text-orange-600 font-medium" : "text-muted-foreground"}>
                              {diasRestantes > 0 ? `${diasRestantes} dias restantes` : `${Math.abs(diasRestantes)} dias atrasado`}
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Users className="h-4 w-4 text-muted-foreground" />
                            <span className="text-muted-foreground">
                              {action.alunosAtendidos}/{action.alunosAlvo} alunos
                            </span>
                          </div>
                        </div>
                        <Progress value={action.progresso} className="h-2" />
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Financials Tab */}
        <TabsContent value="financials" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Custos por Grupo</CardTitle>
                <CardDescription>Distribuição de investimento</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {Array.from(new Set(actions.map(a => a.grupo))).map((grupo) => {
                    const grupoActions = actions.filter(a => a.grupo === grupo);
                    const grupoCusto = grupoActions.reduce((s, a) => s + a.custoTotal, 0);
                    const grupoRealizado = grupoActions.reduce((s, a) => s + a.custoRealizado, 0);
                    const percentage = (grupoCusto / totalCost) * 100;

                    return (
                      <div key={grupo} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium">{grupo}</span>
                          <span className="text-sm text-muted-foreground">
                            R$ {(grupoCusto / 1000).toFixed(0)}K ({percentage.toFixed(0)}%)
                          </span>
                        </div>
                        <div className="space-y-1">
                          <Progress value={(grupoRealizado / grupoCusto) * 100} />
                          <p className="text-xs text-muted-foreground">
                            R$ {(grupoRealizado / 1000).toFixed(0)}K realizado de R$ {(grupoCusto / 1000).toFixed(0)}K
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>ROI por Ação</CardTitle>
                <CardDescription>Retorno sobre investimento</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {actions.map((action) => {
                    const roi = ((action.impactoFinanceiro - action.custoTotal) / action.custoTotal) * 100;
                    
                    return (
                      <div key={action.id} className="flex items-center justify-between p-3 rounded-lg border border-border">
                        <div className="flex-1">
                          <p className="text-sm font-medium">{action.nome}</p>
                          <p className="text-xs text-muted-foreground">
                            Custo: R$ {(action.custoTotal / 1000).toFixed(0)}K | Impacto: R$ {(action.impactoFinanceiro / 1000).toFixed(0)}K
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          {roi > 0 ? (
                            <ArrowUpRight className="h-4 w-4 text-green-600" />
                          ) : (
                            <ArrowDownRight className="h-4 w-4 text-red-600" />
                          )}
                          <span className={`text-sm font-bold ${roi > 0 ? 'text-green-600' : 'text-red-600'}`}>
                            {roi.toFixed(0)}%
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Resumo Financeiro */}
          <Card>
            <CardHeader>
              <CardTitle>Resumo Financeiro Consolidado</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-4">
                <div className="p-4 rounded-lg bg-muted">
                  <p className="text-sm text-muted-foreground">Custo Total Planejado</p>
                  <p className="text-2xl font-bold">R$ {(totalCost / 1000).toFixed(0)}K</p>
                </div>
                <div className="p-4 rounded-lg bg-muted">
                  <p className="text-sm text-muted-foreground">Custo Realizado</p>
                  <p className="text-2xl font-bold">R$ {(totalSpent / 1000).toFixed(0)}K</p>
                </div>
                <div className="p-4 rounded-lg bg-green-50 dark:bg-green-950/20">
                  <p className="text-sm text-muted-foreground">Impacto Total</p>
                  <p className="text-2xl font-bold text-green-600">R$ {(totalImpact / 1000).toFixed(0)}K</p>
                </div>
                <div className="p-4 rounded-lg bg-primary/10">
                  <p className="text-sm text-muted-foreground">ROI Médio</p>
                  <p className="text-2xl font-bold text-primary">
                    {(((totalImpact - totalCost) / totalCost) * 100).toFixed(0)}%
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
