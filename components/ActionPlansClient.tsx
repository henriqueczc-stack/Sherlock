"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  CheckCircle2, 
  Circle, 
  Clock, 
  AlertCircle, 
  XCircle,
  User,
  Calendar,
  Filter,
  Sparkles,
  Loader2,
  BarChart3,
  List,
  Kanban
} from "lucide-react";
import { motion } from "framer-motion";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import GanttChart from "./GanttChart";
import CreateActionPlanDialog from "./CreateActionPlanDialog";
import KanbanByCourse from "./KanbanByCourse";

interface ActionPlan {
  id: string;
  title: string;
  description: string | null;
  status: 'todo' | 'in_progress' | 'scheduled' | 'done' | 'cancelled';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  category: 'academic' | 'financial' | 'engagement' | 'personal' | 'other' | null;
  studentId: string;
  studentName: string;
  studentCourse: string;
  studentRiskScore: number;
  assignedTo: string | null;
  assignedUserEmail: string | null;
  createdBy: string;
  createdUserEmail: string | null;
  dueDate: string | null;
  scheduledDate: string | null;
  completedAt: string | null;
  createdAt: string;
  updatedAt: string;
  tags: string[];
}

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

interface ActionPlansClientProps {
  initialActions: ActionPlan[];
  currentUserId?: string;
  students: Student[];
}

export default function ActionPlansClient({ initialActions, currentUserId, students: initialStudents }: ActionPlansClientProps) {
  const [actions, setActions] = useState<ActionPlan[]>(initialActions);
  const [students] = useState<Student[]>(initialStudents);
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [priorityFilter, setPriorityFilter] = useState<string>("all");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [viewMode, setViewMode] = useState<"table" | "gantt" | "kanban">("kanban");
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerateActions = async () => {
    const confirmed = window.confirm(
      'A IA irá analisar o perfil dos alunos de alto risco e criar planos de ação personalizados.\n\n' +
      'Este processo pode levar alguns minutos.\n\n' +
      'Deseja continuar?'
    );
    
    if (!confirmed) {
      return;
    }

    setIsGenerating(true);
    
    try {
      console.log('Iniciando geração de planos com IA...');
      
      const response = await fetch('/api/action-plans/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      console.log('Resposta recebida:', response.status);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      console.log('Dados:', data);

      if (data.success) {
        let message = '';
        
        if (data.ai_generated) {
          message = `IA gerou ${data.created} planos de ação personalizados!\n\n` +
                   `Cada plano inclui:\n` +
                   `- Análise detalhada do perfil do aluno\n` +
                   `- Tarefas específicas e práticas\n` +
                   `- Priorização inteligente\n`;
          
          if (data.skipped > 0) {
            message += `\n${data.skipped} alunos já possuem planos ativos.`;
          }
        } else {
          message = `${data.created} planos criados com sucesso!`;
          if (data.skipped > 0) {
            message += `\n${data.skipped} alunos já possuem planos ativos.`;
          }
        }
        
        window.alert(message);
        window.location.reload();
      } else {
        window.alert(`Erro: ${data.error || 'Erro desconhecido'}`);
      }
    } catch (error: any) {
      console.error('Erro ao gerar planos de ação:', error);
      window.alert(
        'Erro ao gerar planos de ação.\n\n' +
        'Detalhes: ' + (error.message || 'Erro desconhecido') + '\n\n' +
        'Verifique o console do navegador para mais informações.'
      );
    } finally {
      setIsGenerating(false);
    }
  };

  const handleActionCreated = () => {
    window.location.reload();
  };

  // Filter actions
  const filteredActions = actions.filter(action => {
    if (statusFilter !== "all" && action.status !== statusFilter) return false;
    if (priorityFilter !== "all" && action.priority !== priorityFilter) return false;
    if (categoryFilter !== "all" && action.category !== categoryFilter) return false;
    return true;
  });

  // Status configuration
  const statusConfig = {
    todo: { label: "A Fazer", icon: Circle, color: "bg-gray-500" },
    in_progress: { label: "Em Andamento", icon: Clock, color: "bg-blue-500" },
    scheduled: { label: "Agendado", icon: Calendar, color: "bg-purple-500" },
    done: { label: "Concluído", icon: CheckCircle2, color: "bg-green-500" },
    cancelled: { label: "Cancelado", icon: XCircle, color: "bg-red-500" },
  };

  // Priority configuration
  const priorityConfig = {
    low: { label: "Baixa", color: "bg-gray-400" },
    medium: { label: "Média", color: "bg-yellow-500" },
    high: { label: "Alta", color: "bg-orange-500" },
    urgent: { label: "Urgente", color: "bg-red-600" },
  };

  // Category configuration
  const categoryConfig = {
    academic: { label: "Acadêmico", color: "text-blue-600" },
    financial: { label: "Financeiro", color: "text-green-600" },
    engagement: { label: "Engajamento", color: "text-purple-600" },
    personal: { label: "Pessoal", color: "text-orange-600" },
    other: { label: "Outro", color: "text-gray-600" },
  };

  // Statistics
  const stats = {
    total: actions.length,
    todo: actions.filter(a => a.status === 'todo').length,
    in_progress: actions.filter(a => a.status === 'in_progress').length,
    scheduled: actions.filter(a => a.status === 'scheduled').length,
    done: actions.filter(a => a.status === 'done').length,
    cancelled: actions.filter(a => a.status === 'cancelled').length,
  };

  const formatDate = (dateString: string | null) => {
    if (!dateString) return "-";
    try {
      return format(new Date(dateString), "dd/MM/yyyy", { locale: ptBR });
    } catch {
      return "-";
    }
  };

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Planos de Ação</h1>
          <p className="text-muted-foreground mt-1">
            Gerencie e acompanhe todas as ações de intervenção com alunos
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            onClick={handleGenerateActions}
            disabled={isGenerating}
            variant="default"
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
          <CreateActionPlanDialog 
            students={students}
            onSuccess={handleActionCreated}
          />
        </div>
      </div>

      {/* View Mode Selector */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Visualização</CardTitle>
            <Tabs value={viewMode} onValueChange={(v) => setViewMode(v as any)}>
              <TabsList>
                <TabsTrigger value="kanban" className="gap-2">
                  <Kanban className="size-4" />
                  Kanban
                </TabsTrigger>
                <TabsTrigger value="table" className="gap-2">
                  <List className="size-4" />
                  Tabela
                </TabsTrigger>
                <TabsTrigger value="gantt" className="gap-2">
                  <BarChart3 className="size-4" />
                  Gantt
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
        </CardHeader>
      </Card>

      {/* Statistics Cards (only for table/gantt views) */}
      {viewMode !== "kanban" && (
      <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Total</CardDescription>
            <CardTitle className="text-3xl">{stats.total}</CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>A Fazer</CardDescription>
            <CardTitle className="text-3xl text-gray-600">{stats.todo}</CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Em Andamento</CardDescription>
            <CardTitle className="text-3xl text-blue-600">{stats.in_progress}</CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Agendado</CardDescription>
            <CardTitle className="text-3xl text-purple-600">{stats.scheduled}</CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Concluído</CardDescription>
            <CardTitle className="text-3xl text-green-600">{stats.done}</CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Cancelado</CardDescription>
            <CardTitle className="text-3xl text-red-600">{stats.cancelled}</CardTitle>
          </CardHeader>
        </Card>
      </div>
      )}

      {/* Filters (only for table/gantt views) */}
      {viewMode !== "kanban" && (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="size-5" />
            Filtros
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="text-sm font-medium mb-2 block">Status</label>
            <Tabs value={statusFilter} onValueChange={setStatusFilter}>
              <TabsList className="flex-wrap h-auto">
                <TabsTrigger value="all">Todos ({actions.length})</TabsTrigger>
                <TabsTrigger value="todo">A Fazer ({stats.todo})</TabsTrigger>
                <TabsTrigger value="in_progress">Em Andamento ({stats.in_progress})</TabsTrigger>
                <TabsTrigger value="scheduled">Agendado ({stats.scheduled})</TabsTrigger>
                <TabsTrigger value="done">Concluído ({stats.done})</TabsTrigger>
                <TabsTrigger value="cancelled">Cancelado ({stats.cancelled})</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium mb-2 block">Prioridade</label>
              <Tabs value={priorityFilter} onValueChange={setPriorityFilter}>
                <TabsList className="flex-wrap h-auto">
                  <TabsTrigger value="all">Todas</TabsTrigger>
                  <TabsTrigger value="urgent">Urgente</TabsTrigger>
                  <TabsTrigger value="high">Alta</TabsTrigger>
                  <TabsTrigger value="medium">Média</TabsTrigger>
                  <TabsTrigger value="low">Baixa</TabsTrigger>
                </TabsList>
              </Tabs>
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">Categoria</label>
              <Tabs value={categoryFilter} onValueChange={setCategoryFilter}>
                <TabsList className="flex-wrap h-auto">
                  <TabsTrigger value="all">Todas</TabsTrigger>
                  <TabsTrigger value="academic">Acadêmico</TabsTrigger>
                  <TabsTrigger value="financial">Financeiro</TabsTrigger>
                  <TabsTrigger value="engagement">Engajamento</TabsTrigger>
                  <TabsTrigger value="personal">Pessoal</TabsTrigger>
                  <TabsTrigger value="other">Outro</TabsTrigger>
                </TabsList>
              </Tabs>
            </div>
          </div>
        </CardContent>
      </Card>
      )}

      {/* Kanban View */}
      {viewMode === "kanban" && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <KanbanByCourse students={students} />
        </motion.div>
      )}

      {/* Gantt View */}
      {viewMode === "gantt" && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <GanttChart actions={filteredActions} />
        </motion.div>
      )}

      {/* Table View */}
      {viewMode === "table" && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <Card>
          <CardHeader>
            <CardTitle>Lista de Ações ({filteredActions.length})</CardTitle>
            <CardDescription>
              Todas as ações de intervenção registradas
            </CardDescription>
          </CardHeader>
          <CardContent>
            {filteredActions.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">
                <AlertCircle className="size-12 mx-auto mb-4 opacity-50" />
                <p>Nenhuma ação encontrada com os filtros selecionados</p>
              </div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Status</TableHead>
                    <TableHead>Título</TableHead>
                    <TableHead>Aluno</TableHead>
                    <TableHead>Curso</TableHead>
                    <TableHead>Prioridade</TableHead>
                    <TableHead>Categoria</TableHead>
                    <TableHead>Responsável</TableHead>
                    <TableHead>Prazo</TableHead>
                    <TableHead>Criado em</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredActions.map((action) => {
                    const StatusIcon = statusConfig[action.status].icon;
                    
                    return (
                      <TableRow key={action.id}>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <StatusIcon className="size-4" />
                            <Badge className={statusConfig[action.status].color}>
                              {statusConfig[action.status].label}
                            </Badge>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div>
                            <p className="font-medium">{action.title}</p>
                            {action.description && (
                              <p className="text-xs text-muted-foreground line-clamp-1">
                                {action.description}
                              </p>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div>
                            <p className="font-medium">{action.studentName}</p>
                            <p className="text-xs text-muted-foreground">
                              Risco: {action.studentRiskScore.toFixed(1)}
                            </p>
                          </div>
                        </TableCell>
                        <TableCell>
                          <span className="text-sm">{action.studentCourse}</span>
                        </TableCell>
                        <TableCell>
                          <Badge className={priorityConfig[action.priority].color}>
                            {priorityConfig[action.priority].label}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          {action.category ? (
                            <span className={`text-sm font-medium ${categoryConfig[action.category].color}`}>
                              {categoryConfig[action.category].label}
                            </span>
                          ) : (
                            <span className="text-sm text-muted-foreground">-</span>
                          )}
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <User className="size-3 text-muted-foreground" />
                            <span className="text-xs">
                              {action.assignedUserEmail || "Não atribuído"}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <span className="text-sm">{formatDate(action.dueDate)}</span>
                        </TableCell>
                        <TableCell>
                          <span className="text-sm text-muted-foreground">
                            {formatDate(action.createdAt)}
                          </span>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      </motion.div>
        )}
    </div>
  );
}
