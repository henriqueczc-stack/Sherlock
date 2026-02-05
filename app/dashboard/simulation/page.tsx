"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Calculator, TrendingDown, TrendingUp, DollarSign, Users, AlertTriangle, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";

export default function SimulationPage() {
  const [monthlyFee, setMonthlyFee] = useState("1500");
  const [semester, setSemester] = useState("1");
  const [year, setYear] = useState("2026");
  const [showResults, setShowResults] = useState(false);

  // Mock data - in real app, fetch from database
  const totalStudents = 300;
  const studentsAtRisk = 65;
  const averageDropoutRate = 0.35; // 35% of at-risk students drop out

  const calculateLoss = () => {
    const fee = parseFloat(monthlyFee) || 0;
    const expectedDropouts = Math.round(studentsAtRisk * averageDropoutRate);
    const monthsRemaining = semester === "1" ? 6 : 12;
    const totalLoss = expectedDropouts * fee * monthsRemaining;
    const lifetimeLoss = expectedDropouts * fee * 48; // 4 years average

    return {
      expectedDropouts,
      monthsRemaining,
      totalLoss,
      lifetimeLoss,
      perStudentLoss: fee * monthsRemaining,
    };
  };

  const calculateRetention = () => {
    const fee = parseFloat(monthlyFee) || 0;
    const retentionRate = 0.70; // 70% retention with intervention
    const studentsRetained = Math.round(studentsAtRisk * averageDropoutRate * retentionRate);
    const monthsRemaining = semester === "1" ? 6 : 12;
    const totalGain = studentsRetained * fee * monthsRemaining;
    const lifetimeGain = studentsRetained * fee * 48;

    return {
      studentsRetained,
      monthsRemaining,
      totalGain,
      lifetimeGain,
      perStudentGain: fee * monthsRemaining,
    };
  };

  const loss = calculateLoss();
  const retention = calculateRetention();

  const handleSimulate = () => {
    if (!monthlyFee || !semester || !year) {
      alert("❌ Por favor, preencha todos os campos.");
      return;
    }
    setShowResults(true);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Ambiente de Simulação</h2>
        <p className="text-muted-foreground mt-1">
          Calcule o impacto financeiro da evasão e os benefícios da retenção
        </p>
      </div>

      {/* Input Parameters */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Calculator className="size-5 text-primary" />
            <CardTitle>Parâmetros da Simulação</CardTitle>
          </div>
          <CardDescription>
            Insira os dados para calcular o impacto financeiro
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="monthly-fee">Valor da Mensalidade (R$)</Label>
              <Input
                id="monthly-fee"
                type="number"
                placeholder="1500"
                value={monthlyFee}
                onChange={(e) => setMonthlyFee(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="semester">Semestre</Label>
              <Input
                id="semester"
                type="number"
                min="1"
                max="2"
                placeholder="1"
                value={semester}
                onChange={(e) => setSemester(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="year">Ano</Label>
              <Input
                id="year"
                type="number"
                placeholder="2026"
                value={year}
                onChange={(e) => setYear(e.target.value)}
              />
            </div>
          </div>
          <Button onClick={handleSimulate} className="w-full mt-6" size="lg">
            <Calculator className="mr-2 size-4" />
            Simular Cenários
          </Button>
        </CardContent>
      </Card>

      {/* Current Situation */}
      {showResults && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Situação Atual</CardTitle>
              <CardDescription>
                Panorama dos alunos em risco no {semester}º semestre de {year}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="flex items-center gap-4 p-4 rounded-lg bg-muted">
                  <div className="size-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Users className="size-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{totalStudents}</p>
                    <p className="text-sm text-muted-foreground">Total de Alunos</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 rounded-lg bg-orange-50 dark:bg-orange-950/20">
                  <div className="size-12 rounded-full bg-orange-500/10 flex items-center justify-center">
                    <AlertTriangle className="size-6 text-orange-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-orange-600">{studentsAtRisk}</p>
                    <p className="text-sm text-muted-foreground">Alunos em Risco</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 rounded-lg bg-red-50 dark:bg-red-950/20">
                  <div className="size-12 rounded-full bg-red-500/10 flex items-center justify-center">
                    <TrendingDown className="size-6 text-red-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-red-600">{loss.expectedDropouts}</p>
                    <p className="text-sm text-muted-foreground">Evasões Esperadas</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Results Tabs */}
      {showResults && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
        >
          <Tabs defaultValue="loss" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="loss">
                <TrendingDown className="mr-2 size-4" />
                Prejuízo por Evasão
              </TabsTrigger>
              <TabsTrigger value="retention">
                <TrendingUp className="mr-2 size-4" />
                Lucro por Retenção
              </TabsTrigger>
            </TabsList>

            {/* Loss Tab */}
            <TabsContent value="loss" className="space-y-4">
              <Card className="border-red-200 dark:border-red-900">
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <TrendingDown className="size-5 text-red-600" />
                    <CardTitle className="text-red-600">Cenário de Evasão</CardTitle>
                  </div>
                  <CardDescription>
                    Impacto financeiro se não houver intervenção
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="p-6 rounded-lg bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900">
                      <div className="flex items-center gap-2 mb-2">
                        <DollarSign className="size-5 text-red-600" />
                        <p className="text-sm font-medium text-muted-foreground">Prejuízo no Semestre</p>
                      </div>
                      <p className="text-3xl font-bold text-red-600">
                        R$ {loss.totalLoss.toLocaleString('pt-BR')}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {loss.expectedDropouts} alunos × R$ {parseFloat(monthlyFee).toLocaleString('pt-BR')} × {loss.monthsRemaining} meses
                      </p>
                    </div>

                    <div className="p-6 rounded-lg bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900">
                      <div className="flex items-center gap-2 mb-2">
                        <DollarSign className="size-5 text-red-600" />
                        <p className="text-sm font-medium text-muted-foreground">Prejuízo Vitalício (4 anos)</p>
                      </div>
                      <p className="text-3xl font-bold text-red-600">
                        R$ {loss.lifetimeLoss.toLocaleString('pt-BR')}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        Valor total que seria recebido até a formatura
                      </p>
                    </div>
                  </div>

                  <div className="p-4 rounded-lg bg-muted">
                    <h4 className="font-semibold mb-3 flex items-center gap-2">
                      <AlertTriangle className="size-4" />
                      Detalhamento do Prejuízo
                    </h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Alunos que devem evadir:</span>
                        <span className="font-medium">{loss.expectedDropouts} alunos</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Prejuízo por aluno (semestre):</span>
                        <span className="font-medium">R$ {loss.perStudentLoss.toLocaleString('pt-BR')}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Taxa de evasão estimada:</span>
                        <span className="font-medium">{(averageDropoutRate * 100).toFixed(0)}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Meses restantes no período:</span>
                        <span className="font-medium">{loss.monthsRemaining} meses</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Retention Tab */}
            <TabsContent value="retention" className="space-y-4">
              <Card className="border-green-200 dark:border-green-900">
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <TrendingUp className="size-5 text-green-600" />
                    <CardTitle className="text-green-600">Cenário de Retenção</CardTitle>
                  </div>
                  <CardDescription>
                    Ganho financeiro com intervenção efetiva
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="p-6 rounded-lg bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-900">
                      <div className="flex items-center gap-2 mb-2">
                        <DollarSign className="size-5 text-green-600" />
                        <p className="text-sm font-medium text-muted-foreground">Receita Preservada (Semestre)</p>
                      </div>
                      <p className="text-3xl font-bold text-green-600">
                        R$ {retention.totalGain.toLocaleString('pt-BR')}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {retention.studentsRetained} alunos × R$ {parseFloat(monthlyFee).toLocaleString('pt-BR')} × {retention.monthsRemaining} meses
                      </p>
                    </div>

                    <div className="p-6 rounded-lg bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-900">
                      <div className="flex items-center gap-2 mb-2">
                        <DollarSign className="size-5 text-green-600" />
                        <p className="text-sm font-medium text-muted-foreground">Receita Vitalícia (4 anos)</p>
                      </div>
                      <p className="text-3xl font-bold text-green-600">
                        R$ {retention.lifetimeGain.toLocaleString('pt-BR')}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        Valor total até a formatura dos alunos retidos
                      </p>
                    </div>
                  </div>

                  <div className="p-4 rounded-lg bg-muted">
                    <h4 className="font-semibold mb-3 flex items-center gap-2">
                      <CheckCircle2 className="size-4" />
                      Detalhamento da Retenção
                    </h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Alunos retidos com intervenção:</span>
                        <span className="font-medium">{retention.studentsRetained} alunos</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Receita por aluno (semestre):</span>
                        <span className="font-medium">R$ {retention.perStudentGain.toLocaleString('pt-BR')}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Taxa de retenção estimada:</span>
                        <span className="font-medium">70%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">ROI da intervenção:</span>
                        <span className="font-medium text-green-600">+{((retention.totalGain / loss.totalLoss) * 100).toFixed(0)}%</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 rounded-lg bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-900">
                    <h4 className="font-semibold mb-2 text-green-900 dark:text-green-100">💡 Benefícios da Retenção</h4>
                    <ul className="space-y-1 text-sm text-green-800 dark:text-green-200">
                      <li>✓ Preservação de receita imediata</li>
                      <li>✓ Melhoria da reputação institucional</li>
                      <li>✓ Redução de custos de captação de novos alunos</li>
                      <li>✓ Aumento da taxa de conclusão</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </motion.div>
      )}
    </div>
  );
}
