"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MoreHorizontal, AlertCircle, TrendingUp, Clock } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface Student {
  id: string;
  name: string;
  email: string;
  course: string;
  risk_score: number;
  attendance: number;
  grades: number;
  engagement: number;
  financial_status: string;
  responsible?: string;
}

interface PriorityStudentsListProps {
  students: Student[];
}

export default function PriorityStudentsList({ students }: PriorityStudentsListProps) {
  const [activeTab, setActiveTab] = useState("overview");

  // Sort students by risk score (highest first)
  const sortedStudents = [...students].sort((a, b) => (b.risk_score || 0) - (a.risk_score || 0));

  // Get status based on risk score
  const getStatus = (riskScore: number | undefined) => {
    const score = riskScore || 0;
    if (score >= 7) return { label: "Crítico", color: "bg-red-500" };
    if (score >= 5) return { label: "Alto", color: "bg-orange-500" };
    if (score >= 3) return { label: "Médio", color: "bg-yellow-500" };
    return { label: "Baixo", color: "bg-green-500" };
  };

  // Filter based on active tab
  const getFilteredStudents = () => {
    switch (activeTab) {
      case "history":
        return sortedStudents.filter(s => (s.risk_score || 0) >= 5);
      case "top":
        return sortedStudents.slice(0, 10);
      default:
        return sortedStudents.slice(0, 20);
    }
  };

  const filteredStudents = getFilteredStudents();

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Alunos Prioritários</CardTitle>
            <CardDescription>
              Lista de alunos que requerem atenção imediata
            </CardDescription>
          </div>
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-auto">
            <TabsList>
              <TabsTrigger value="overview">Visão Geral</TabsTrigger>
              <TabsTrigger value="history">Histórico</TabsTrigger>
              <TabsTrigger value="top">Principais</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          {/* Header Row */}
          <div className="grid grid-cols-12 gap-4 px-4 py-2 text-sm font-medium text-muted-foreground border-b">
            <div className="col-span-3">Aluno</div>
            <div className="col-span-2">Curso</div>
            <div className="col-span-2">Status</div>
            <div className="col-span-1 text-center">Score</div>
            <div className="col-span-2 text-center">Frequência</div>
            <div className="col-span-2">Responsável</div>
          </div>

          {/* Student Rows */}
          {filteredStudents.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <AlertCircle className="size-12 text-muted-foreground mb-4" />
              <p className="text-sm text-muted-foreground">
                Nenhum aluno prioritário encontrado
              </p>
            </div>
          ) : (
            filteredStudents.map((student, index) => {
              const status = getStatus(student.risk_score);
              
              return (
                <div
                  key={student.id || index}
                  className="grid grid-cols-12 gap-4 px-4 py-3 items-center hover:bg-muted/50 rounded-lg transition-colors group"
                >
                  {/* Aluno */}
                  <div className="col-span-3">
                    <div className="flex items-center gap-3">
                      <div className="size-8 rounded-full bg-primary/10 flex items-center justify-center text-sm font-semibold text-primary">
                        {student.name?.charAt(0) || "?"}
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-medium truncate">
                          {student.name || "Sem nome"}
                        </p>
                        <p className="text-xs text-muted-foreground truncate">
                          {student.email}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Curso */}
                  <div className="col-span-2">
                    <p className="text-sm truncate">{student.course}</p>
                  </div>

                  {/* Status */}
                  <div className="col-span-2">
                    <Badge
                      variant="outline"
                      className="gap-1.5 border-0"
                    >
                      <div className={`size-2 rounded-full ${status.color}`} />
                      {status.label}
                    </Badge>
                  </div>

                  {/* Score */}
                  <div className="col-span-1 text-center">
                    <div className="inline-flex items-center justify-center size-10 rounded-lg bg-muted">
                      <span className="text-sm font-mono font-bold">
                        {(student.risk_score || 0).toFixed(1)}
                      </span>
                    </div>
                  </div>

                  {/* Frequência */}
                  <div className="col-span-2">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                        <div
                          className={`h-full transition-all ${
                            (student.attendance || 0) >= 75
                              ? "bg-green-500"
                              : (student.attendance || 0) >= 50
                              ? "bg-yellow-500"
                              : "bg-red-500"
                          }`}
                          style={{ width: `${Math.min(student.attendance || 0, 100)}%` }}
                        />
                      </div>
                      <span className="text-xs font-medium w-10 text-right">
                        {(student.attendance || 0).toFixed(0)}%
                      </span>
                    </div>
                  </div>

                  {/* Responsável */}
                  <div className="col-span-1">
                    <p className="text-sm text-muted-foreground truncate">
                      {student.responsible || "Não atribuído"}
                    </p>
                  </div>

                  {/* Actions */}
                  <div className="col-span-1 flex justify-end">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="size-8 opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <MoreHorizontal className="size-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>
                          <Clock className="mr-2 size-4" />
                          Ver histórico
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <TrendingUp className="mr-2 size-4" />
                          Criar ação
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <AlertCircle className="mr-2 size-4" />
                          Marcar como urgente
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer with pagination info */}
        {filteredStudents.length > 0 && (
          <div className="flex items-center justify-between px-4 py-3 border-t mt-4">
            <p className="text-sm text-muted-foreground">
              Mostrando {filteredStudents.length} de {sortedStudents.length} alunos
            </p>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" disabled>
                Anterior
              </Button>
              <span className="text-sm text-muted-foreground">
                Página 1 de 1
              </span>
              <Button variant="outline" size="sm" disabled>
                Próximo
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
