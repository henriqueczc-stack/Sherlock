"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { 
  Clock, 
  User, 
  CheckCircle2,
  Sparkles,
  Loader2,
  AlertCircle,
  Mail,
  GraduationCap,
  TrendingUp,
  BookOpen,
  Users as UsersIcon,
  DollarSign
} from "lucide-react";

interface Student {
  id: string;
  name: string;
  email: string;
  course: string;
  risk_score: number;
  attendance: number | null;
  grades: number | null;
  engagement: number | null;
  financial_status: string | null;
}

interface Task {
  id: string;
  title: string;
  description: string;
  estimated_hours: number;
  responsible: string;
  area: string;
  completed: boolean;
  order: number;
}

interface StudentCardModalProps {
  student: Student;
  tasks: Task[];
  isOpen: boolean;
  onClose: () => void;
  onGenerateTasks: () => void;
  isGenerating: boolean;
  onToggleTask?: (taskId: string) => void;
}

export default function StudentCardModal({
  student,
  tasks,
  isOpen,
  onClose,
  onGenerateTasks,
  isGenerating,
  onToggleTask,
}: StudentCardModalProps) {
  const getRiskColor = (score: number) => {
    if (score >= 9) return 'bg-red-600';
    if (score >= 7) return 'bg-orange-500';
    if (score >= 5) return 'bg-yellow-500';
    return 'bg-green-500';
  };

  const getTotalTime = () => {
    return tasks.reduce((sum, task) => sum + task.estimated_hours, 0);
  };

  const getCompletedTasks = () => {
    return tasks.filter(t => t.completed).length;
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <DialogTitle className="text-2xl">{student.name}</DialogTitle>
              <DialogDescription className="flex items-center gap-2 mt-2">
                <Mail className="size-4" />
                {student.email}
              </DialogDescription>
            </div>
            <Badge className={`${getRiskColor(student.risk_score)} text-white text-lg px-3 py-1`}>
              {student.risk_score.toFixed(1)}
            </Badge>
          </div>
        </DialogHeader>

        {/* Student Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
          <div className="p-3 bg-muted rounded-lg">
            <div className="flex items-center gap-2 text-muted-foreground text-sm mb-1">
              <GraduationCap className="size-4" />
              <span>Curso</span>
            </div>
            <p className="font-semibold text-sm">{student.course}</p>
          </div>

          <div className="p-3 bg-muted rounded-lg">
            <div className="flex items-center gap-2 text-muted-foreground text-sm mb-1">
              <TrendingUp className="size-4" />
              <span>Frequência</span>
            </div>
            <p className="font-semibold">{student.attendance?.toFixed(0) || 'N/A'}%</p>
          </div>

          <div className="p-3 bg-muted rounded-lg">
            <div className="flex items-center gap-2 text-muted-foreground text-sm mb-1">
              <BookOpen className="size-4" />
              <span>Notas</span>
            </div>
            <p className="font-semibold">{student.grades?.toFixed(1) || 'N/A'}</p>
          </div>

          <div className="p-3 bg-muted rounded-lg">
            <div className="flex items-center gap-2 text-muted-foreground text-sm mb-1">
              <UsersIcon className="size-4" />
              <span>Engajamento</span>
            </div>
            <p className="font-semibold">{student.engagement?.toFixed(0) || 'N/A'}%</p>
          </div>
        </div>

        {/* Financial Status */}
        {student.financial_status && (
          <div className="mt-4 p-3 bg-muted rounded-lg flex items-center gap-2">
            <DollarSign className="size-5 text-muted-foreground" />
            <span className="text-sm">Status Financeiro:</span>
            <Badge variant={student.financial_status === 'Inadimplente' ? 'destructive' : 'secondary'}>
              {student.financial_status}
            </Badge>
          </div>
        )}

        {/* Tasks Section */}
        <div className="mt-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold">Plano de Ação</h3>
            {tasks.length > 0 && (
              <div className="text-sm text-muted-foreground">
                {getCompletedTasks()}/{tasks.length} tarefas • ~{getTotalTime()}h
              </div>
            )}
          </div>

          {tasks.length === 0 ? (
            <div className="text-center py-8 space-y-4">
              <AlertCircle className="size-12 mx-auto text-muted-foreground" />
              <p className="text-muted-foreground">
                Nenhum plano de ação gerado ainda
              </p>
              <Button
                onClick={onGenerateTasks}
                disabled={isGenerating}
                className="gap-2"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="size-4 animate-spin" />
                    Gerando com IA...
                  </>
                ) : (
                  <>
                    <Sparkles className="size-4" />
                    Gerar com IA
                  </>
                )}
              </Button>
            </div>
          ) : (
            <div className="space-y-3">
              {tasks.sort((a, b) => a.order - b.order).map((task) => (
                <div
                  key={task.id}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    task.completed 
                      ? 'bg-green-50 dark:bg-green-950/20 border-green-200 dark:border-green-800' 
                      : 'bg-card border-border hover:border-primary/50'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <button
                      onClick={() => onToggleTask && onToggleTask(task.id)}
                      className="mt-1"
                    >
                      <CheckCircle2 
                        className={`size-5 transition-colors ${
                          task.completed 
                            ? 'text-green-600 fill-green-600' 
                            : 'text-gray-400 hover:text-green-600'
                        }`}
                      />
                    </button>

                    <div className="flex-1 space-y-2">
                      <div className="flex items-start justify-between gap-2">
                        <h4 className={`font-medium ${task.completed ? 'line-through text-muted-foreground' : ''}`}>
                          {task.order}. {task.title}
                        </h4>
                        <Badge variant="outline" className="flex-shrink-0">
                          {task.area}
                        </Badge>
                      </div>

                      <p className="text-sm text-muted-foreground">
                        {task.description}
                      </p>

                      <div className="flex items-center gap-4 text-sm">
                        <div className="flex items-center gap-1 text-muted-foreground">
                          <Clock className="size-4" />
                          <span>{task.estimated_hours}h</span>
                        </div>
                        <div className="flex items-center gap-1 text-muted-foreground">
                          <User className="size-4" />
                          <span>{task.responsible}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {/* Regenerate Button */}
              <Button
                onClick={onGenerateTasks}
                disabled={isGenerating}
                variant="outline"
                className="w-full gap-2"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="size-4 animate-spin" />
                    Regenerando...
                  </>
                ) : (
                  <>
                    <Sparkles className="size-4" />
                    Regenerar Plano
                  </>
                )}
              </Button>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
