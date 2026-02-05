"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, DollarSign, User, GraduationCap } from "lucide-react";
import { motion } from "framer-motion";

interface Student {
  id: string;
  nome: string;
  curso: string;
  riskScore: number;
  impactoFinanceiro: number;
  mensalidade: number;
  attendance: number;
  grades: number;
  engagement: number;
}

interface HeatmapClientProps {
  students: Student[];
}

export default function HeatmapClient({ students }: HeatmapClientProps) {
  const [selectedCourse, setSelectedCourse] = useState<string>("all");
  const [viewMode, setViewMode] = useState<"student" | "course">("student");

  // Get unique courses from students
  const uniqueCourses = Array.from(new Set(students.map(s => s.curso))).sort();
  const courses = ["all", ...uniqueCourses];

  const filteredStudents = selectedCourse === "all" 
    ? students 
    : students.filter(s => s.curso === selectedCourse);

  // Calculate grid position (0-10 for both axes)
  const getGridPosition = (student: Student) => {
    const x = student.riskScore; // 0-10
    const maxImpact = Math.max(...students.map(s => s.impactoFinanceiro), 150000);
    const y = (student.impactoFinanceiro / maxImpact) * 10; // Normalize to 0-10
    return { x, y: Math.min(y, 10) };
  };

  // Determine criticality based on risk and impact
  const getCriticality = (risk: number, impact: number) => {
    const score = (risk * 0.6) + (impact * 0.4); // Higher weight for risk
    if (score >= 8) return { level: "Crítico", color: "bg-red-500", textColor: "text-red-900" };
    if (score >= 6) return { level: "Alto", color: "bg-orange-500", textColor: "text-orange-900" };
    if (score >= 4) return { level: "Médio", color: "bg-yellow-500", textColor: "text-yellow-900" };
    return { level: "Baixo", color: "bg-green-500", textColor: "text-green-900" };
  };

  // Group students by quadrant
  const getQuadrant = (x: number, y: number) => {
    if (x >= 7 && y >= 7) return "critical"; // High risk, high impact
    if (x >= 7 && y < 7) return "high"; // High risk, low impact
    if (x < 7 && y >= 7) return "consider"; // Low risk, high impact
    return "monitor"; // Low risk, low impact
  };

  const quadrantLabels = {
    critical: { label: "Crítico", desc: "Contatar imediatamente", color: "text-red-600" },
    high: { label: "Reavaliar", desc: "Monitorar de perto", color: "text-orange-600" },
    consider: { label: "Considerar", desc: "Avaliar estratégia", color: "text-yellow-600" },
    monitor: { label: "Monitorar", desc: "Acompanhamento regular", color: "text-green-600" },
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Heatmap de Criticidade</h2>
        <p className="text-muted-foreground mt-1">
          Matriz de risco vs impacto financeiro para priorização de contatos ({students.length} alunos)
        </p>
      </div>

      {/* Statistics by Criticality Level */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {(() => {
          const maxImpact = Math.max(...students.map(s => s.impactoFinanceiro), 150000);
          const criticalCount = filteredStudents.filter(s => {
            const normalizedImpact = (s.impactoFinanceiro / maxImpact) * 10;
            const score = (s.riskScore * 0.6) + (normalizedImpact * 0.4);
            return score >= 8;
          }).length;
          const highCount = filteredStudents.filter(s => {
            const normalizedImpact = (s.impactoFinanceiro / maxImpact) * 10;
            const score = (s.riskScore * 0.6) + (normalizedImpact * 0.4);
            return score >= 6 && score < 8;
          }).length;
          const mediumCount = filteredStudents.filter(s => {
            const normalizedImpact = (s.impactoFinanceiro / maxImpact) * 10;
            const score = (s.riskScore * 0.6) + (normalizedImpact * 0.4);
            return score >= 4 && score < 6;
          }).length;
          const lowCount = filteredStudents.filter(s => {
            const normalizedImpact = (s.impactoFinanceiro / maxImpact) * 10;
            const score = (s.riskScore * 0.6) + (normalizedImpact * 0.4);
            return score < 4;
          }).length;

          return (
            <>
              <Card>
                <CardHeader className="pb-2">
                  <CardDescription>Crítico</CardDescription>
                  <CardTitle className="text-3xl text-red-600">{criticalCount}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-xs text-muted-foreground">Score ≥ 8.0</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardDescription>Alto</CardDescription>
                  <CardTitle className="text-3xl text-orange-600">{highCount}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-xs text-muted-foreground">6.0 ≤ Score &lt; 8.0</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardDescription>Médio</CardDescription>
                  <CardTitle className="text-3xl text-yellow-600">{mediumCount}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-xs text-muted-foreground">4.0 ≤ Score &lt; 6.0</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardDescription>Baixo</CardDescription>
                  <CardTitle className="text-3xl text-green-600">{lowCount}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-xs text-muted-foreground">Score &lt; 4.0</p>
                </CardContent>
              </Card>
            </>
          );
        })()}
      </div>

      {/* Course Filter */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg">Filtrar por Curso</CardTitle>
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">Visualizar:</span>
              <Button
                variant={viewMode === "student" ? "default" : "outline"}
                size="sm"
                onClick={() => setViewMode("student")}
              >
                <User className="mr-2 size-4" />
                Alunos
              </Button>
              <Button
                variant={viewMode === "course" ? "default" : "outline"}
                size="sm"
                onClick={() => setViewMode("course")}
              >
                <GraduationCap className="mr-2 size-4" />
                Cursos
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs value={selectedCourse} onValueChange={setSelectedCourse}>
            <TabsList className="flex-wrap h-auto">
              {courses.map((course) => (
                <TabsTrigger key={course} value={course}>
                  {course === "all" ? `Todos (${students.length})` : `${course} (${students.filter(s => s.curso === course).length})`}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </CardContent>
      </Card>

      {/* Heatmap Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Matriz de Criticidade</CardTitle>
            <CardDescription>
              Eixo X: Risco de Evasão (0-10) | Eixo Y: Impacto Financeiro (0-10)
              {viewMode === "course" && " - Agrupado por Curso"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="relative w-full h-[600px] bg-muted/30 rounded-lg border border-border">
              {/* Grid Lines */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none">
                {/* Vertical lines */}
                {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => (
                  <line
                    key={`v-${i}`}
                    x1={`${i * 10}%`}
                    y1="0"
                    x2={`${i * 10}%`}
                    y2="100%"
                    stroke="currentColor"
                    strokeWidth="1"
                    className="stroke-border"
                    opacity="0.3"
                  />
                ))}
                {/* Horizontal lines */}
                {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => (
                  <line
                    key={`h-${i}`}
                    x1="0"
                    y1={`${i * 10}%`}
                    x2="100%"
                    y2={`${i * 10}%`}
                    stroke="currentColor"
                    strokeWidth="1"
                    className="stroke-border"
                    opacity="0.3"
                  />
                ))}
                {/* Quadrant dividers */}
                <line x1="70%" y1="0" x2="70%" y2="100%" stroke="currentColor" strokeWidth="2" className="stroke-primary" opacity="0.5" />
                <line x1="0" y1="30%" x2="100%" y2="30%" stroke="currentColor" strokeWidth="2" className="stroke-primary" opacity="0.5" />
              </svg>

              {/* Quadrant Labels */}
              <div className="absolute top-2 left-2 text-xs font-semibold text-green-600">Monitorar</div>
              <div className="absolute top-2 right-2 text-xs font-semibold text-red-600">Crítico</div>
              <div className="absolute bottom-2 left-2 text-xs font-semibold text-yellow-600">Considerar</div>
              <div className="absolute bottom-2 right-2 text-xs font-semibold text-orange-600">Reavaliar</div>

              {/* Student/Course Bubbles */}
              {viewMode === "student" ? (
                // Group students by grid cells
                (() => {
                  const maxImpact = Math.max(...students.map(s => s.impactoFinanceiro), 150000);
                  
                  // Create grid cells (1x1 units)
                  const gridCells = new Map<string, Student[]>();
                  
                  filteredStudents.forEach(student => {
                    const { x, y } = getGridPosition(student);
                    // Round to nearest 0.5 to create cells
                    const cellX = Math.round(x * 2) / 2;
                    const cellY = Math.round(y * 2) / 2;
                    const cellKey = `${cellX}-${cellY}`;
                    
                    if (!gridCells.has(cellKey)) {
                      gridCells.set(cellKey, []);
                    }
                    gridCells.get(cellKey)!.push(student);
                  });

                  return Array.from(gridCells.entries()).map(([cellKey, cellStudents], idx) => {
                    if (cellStudents.length === 0) return null;

                    // Calculate average position and criticality for the cell
                    const avgRisk = cellStudents.reduce((sum, s) => sum + s.riskScore, 0) / cellStudents.length;
                    const avgImpact = cellStudents.reduce((sum, s) => sum + s.impactoFinanceiro, 0) / cellStudents.length;
                    const normalizedImpact = (avgImpact / maxImpact) * 10;
                    const criticality = getCriticality(avgRisk, normalizedImpact);
                    
                    // Size based on number of students in this cell
                    const baseSize = 30;
                    const sizeMultiplier = Math.log(cellStudents.length + 1) * 15;
                    const size = baseSize + sizeMultiplier;
                    
                    // Position
                    const leftPercent = Math.max(5, Math.min(95, avgRisk * 10));
                    const bottomPercent = Math.max(5, Math.min(95, normalizedImpact * 10));

                    return (
                      <motion.div
                        key={cellKey}
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: Math.min(idx * 0.005, 1) }}
                        className={`absolute rounded-full ${criticality.color} opacity-80 hover:opacity-100 cursor-pointer transition-all hover:scale-110 hover:z-10 flex flex-col items-center justify-center shadow-lg`}
                        style={{
                          left: `${leftPercent}%`,
                          bottom: `${bottomPercent}%`,
                          width: `${size}px`,
                          height: `${size}px`,
                          transform: 'translate(-50%, 50%)',
                        }}
                        title={`${cellStudents.length} aluno(s) - Risco Médio: ${avgRisk.toFixed(1)} | Impacto Médio: R$ ${avgImpact.toLocaleString('pt-BR')}\n${cellStudents.slice(0, 5).map(s => s.nome).join(', ')}${cellStudents.length > 5 ? '...' : ''}`}
                      >
                        <span className="text-white text-xs font-bold">{cellStudents.length}</span>
                        <span className="text-white text-[8px] opacity-80">{criticality.level}</span>
                      </motion.div>
                    );
                  });
                })()
              ) : (
                // Course grouped bubbles
                courses.filter(c => c !== "all").map((course, idx) => {
                  const courseStudents = students.filter(s => s.curso === course);
                  if (courseStudents.length === 0) return null;

                  const avgRisk = courseStudents.reduce((sum, s) => sum + s.riskScore, 0) / courseStudents.length;
                  const totalImpact = courseStudents.reduce((sum, s) => sum + s.impactoFinanceiro, 0);
                  const maxImpact = Math.max(...students.map(s => s.impactoFinanceiro), 150000);
                  const normalizedImpact = (totalImpact / maxImpact) * 10;
                  const criticality = getCriticality(avgRisk, normalizedImpact);
                  const size = 40 + Math.min(courseStudents.length * 0.5, 60);
                  
                  // Adjust position to keep within bounds
                  const leftPercent = Math.max(5, Math.min(95, avgRisk * 10));
                  const bottomPercent = Math.max(5, Math.min(95, Math.min(normalizedImpact, 10) * 10));

                  return (
                    <motion.div
                      key={course}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: idx * 0.1 }}
                      className={`absolute rounded-full ${criticality.color} opacity-70 hover:opacity-100 cursor-pointer transition-all hover:scale-110 flex flex-col items-center justify-center`}
                      style={{
                        left: `${leftPercent}%`,
                        bottom: `${bottomPercent}%`,
                        width: `${size}px`,
                        height: `${size}px`,
                        transform: 'translate(-50%, 50%)',
                      }}
                      title={`${course} - ${courseStudents.length} alunos - Risco Médio: ${avgRisk.toFixed(1)} | Impacto Total: R$ ${totalImpact.toLocaleString('pt-BR')}`}
                    >
                      <span className="text-white text-[10px] font-bold leading-tight text-center px-1">{course.substring(0, 10)}</span>
                      <span className="text-white text-[8px] opacity-80">{courseStudents.length}</span>
                    </motion.div>
                  );
                })
              )}

              {/* Axis Labels */}
              <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 text-sm font-medium text-muted-foreground">
                Risco de Evasão →
              </div>
              <div className="absolute left-0 top-1/2 transform -translate-y-1/2 -rotate-90 text-sm font-medium text-muted-foreground">
                ← Impacto Financeiro
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Students Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Lista Detalhada - {selectedCourse === "all" ? "Todos os Cursos" : selectedCourse}</CardTitle>
            <CardDescription>
              Top 50 alunos ordenados por criticidade (risco + impacto)
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Aluno</TableHead>
                  <TableHead>Curso</TableHead>
                  <TableHead className="text-right">Risco</TableHead>
                  <TableHead className="text-right">Impacto (R$)</TableHead>
                  <TableHead className="text-right">Mensalidade</TableHead>
                  <TableHead>Criticidade</TableHead>
                  <TableHead>Ação</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredStudents
                  .sort((a, b) => {
                    const maxImpact = Math.max(...students.map(s => s.impactoFinanceiro), 150000);
                    const scoreA = (a.riskScore * 0.6) + ((a.impactoFinanceiro / maxImpact) * 10 * 0.4);
                    const scoreB = (b.riskScore * 0.6) + ((b.impactoFinanceiro / maxImpact) * 10 * 0.4);
                    return scoreB - scoreA;
                  })
                  .slice(0, 50)
                  .map((student) => {
                    const maxImpact = Math.max(...students.map(s => s.impactoFinanceiro), 150000);
                    const normalizedImpact = (student.impactoFinanceiro / maxImpact) * 10;
                    const criticality = getCriticality(student.riskScore, normalizedImpact);
                    const { x, y } = getGridPosition(student);
                    const quadrant = getQuadrant(x, y);
                    const quadrantInfo = quadrantLabels[quadrant];

                    return (
                      <TableRow key={student.id}>
                        <TableCell className="font-medium">{student.nome}</TableCell>
                        <TableCell>{student.curso}</TableCell>
                        <TableCell className="text-right">
                          <div className="flex items-center justify-end gap-2">
                            <AlertTriangle className="size-4 text-orange-600" />
                            <span className="font-mono font-semibold">{student.riskScore.toFixed(1)}</span>
                          </div>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex items-center justify-end gap-2">
                            <DollarSign className="size-4 text-green-600" />
                            <span className="font-mono">{student.impactoFinanceiro.toLocaleString('pt-BR')}</span>
                          </div>
                        </TableCell>
                        <TableCell className="text-right">
                          <span className="text-muted-foreground">R$ {student.mensalidade.toLocaleString('pt-BR')}</span>
                        </TableCell>
                        <TableCell>
                          <Badge className={criticality.color}>
                            {criticality.level}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <span className={`text-sm font-medium ${quadrantInfo.color}`}>
                            {quadrantInfo.desc}
                          </span>
                        </TableCell>
                      </TableRow>
                    );
                  })}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </motion.div>

      {/* Legend */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Legenda</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-4 gap-4">
            {Object.entries(quadrantLabels).map(([key, info]) => (
              <div key={key} className="flex items-start gap-3 p-3 rounded-lg border border-border">
                <div className={`size-4 rounded-full mt-1 ${
                  key === 'critical' ? 'bg-red-500' :
                  key === 'high' ? 'bg-orange-500' :
                  key === 'consider' ? 'bg-yellow-500' :
                  'bg-green-500'
                }`} />
                <div>
                  <p className={`font-semibold ${info.color}`}>{info.label}</p>
                  <p className="text-xs text-muted-foreground">{info.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
