"use client";

import { useMemo } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { format, differenceInDays, startOfMonth, endOfMonth, addDays, isSameDay } from "date-fns";
import { ptBR } from "date-fns/locale";
import { Calendar, User } from "lucide-react";

interface ActionPlan {
  id: string;
  title: string;
  description: string | null;
  status: 'todo' | 'in_progress' | 'scheduled' | 'done' | 'cancelled';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  category: 'academic' | 'financial' | 'engagement' | 'personal' | 'other' | null;
  studentName: string;
  studentCourse: string;
  studentRiskScore: number;
  assignedUserEmail: string | null;
  dueDate: string | null;
  scheduledDate: string | null;
  createdAt: string;
}

interface GanttChartProps {
  actions: ActionPlan[];
}

export default function GanttChart({ actions }: GanttChartProps) {
  // Filter out cancelled actions and actions without dates
  const validActions = actions.filter(
    action => action.status !== 'cancelled' && (action.dueDate || action.scheduledDate)
  );

  // Calculate date range
  const { startDate, endDate, totalDays } = useMemo(() => {
    if (validActions.length === 0) {
      const today = new Date();
      return {
        startDate: startOfMonth(today),
        endDate: endOfMonth(today),
        totalDays: 30,
      };
    }

    const dates = validActions
      .map(a => new Date(a.dueDate || a.scheduledDate || a.createdAt))
      .filter(d => !isNaN(d.getTime()));

    const minDate = new Date(Math.min(...dates.map(d => d.getTime())));
    const maxDate = new Date(Math.max(...dates.map(d => d.getTime())));

    // Add 5 days buffer on each side
    const start = addDays(startOfMonth(minDate), -5);
    const end = addDays(endOfMonth(maxDate), 5);

    return {
      startDate: start,
      endDate: end,
      totalDays: differenceInDays(end, start),
    };
  }, [validActions]);

  // Generate days array for header
  const days = useMemo(() => {
    const result = [];
    let currentDate = new Date(startDate);
    
    while (currentDate <= endDate) {
      result.push(new Date(currentDate));
      currentDate = addDays(currentDate, 1);
    }
    
    return result;
  }, [startDate, endDate]);

  // Calculate bar position and width
  const getBarStyle = (action: ActionPlan) => {
    const actionDate = new Date(action.dueDate || action.scheduledDate || action.createdAt);
    const createdDate = new Date(action.createdAt);
    
    const startDay = differenceInDays(createdDate, startDate);
    const endDay = differenceInDays(actionDate, startDate);
    const duration = Math.max(1, endDay - startDay);
    
    const leftPercent = (startDay / totalDays) * 100;
    const widthPercent = (duration / totalDays) * 100;

    return {
      left: `${Math.max(0, leftPercent)}%`,
      width: `${Math.min(widthPercent, 100 - leftPercent)}%`,
    };
  };

  // Status colors
  const statusColors = {
    todo: 'bg-gray-400',
    in_progress: 'bg-blue-500',
    scheduled: 'bg-purple-500',
    done: 'bg-green-500',
    cancelled: 'bg-red-500',
  };

  // Priority colors
  const priorityColors = {
    low: 'border-l-gray-400',
    medium: 'border-l-yellow-500',
    high: 'border-l-orange-500',
    urgent: 'border-l-red-600',
  };

  const today = new Date();

  if (validActions.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Gráfico de Gantt</CardTitle>
          <CardDescription>Nenhuma ação com data agendada</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-center py-12 text-muted-foreground">
            <Calendar className="size-12 mx-auto mb-4 opacity-50" />
            <p>Crie ações com datas para visualizar o cronograma</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Gráfico de Gantt</CardTitle>
        <CardDescription>
          Cronograma de {validActions.length} ações ({format(startDate, "dd/MM", { locale: ptBR })} - {format(endDate, "dd/MM/yyyy", { locale: ptBR })})
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <div className="min-w-[800px]">
            {/* Header with dates */}
            <div className="flex border-b border-border mb-4 pb-2">
              <div className="w-64 flex-shrink-0 font-semibold text-sm">Ação</div>
              <div className="flex-1 relative">
                <div className="flex text-xs text-muted-foreground">
                  {days.filter((_, i) => i % 7 === 0 || i === days.length - 1).map((day, idx) => (
                    <div
                      key={idx}
                      className="flex-1 text-center"
                      style={{ minWidth: '60px' }}
                    >
                      {format(day, "dd/MM")}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Gantt rows */}
            <div className="space-y-3">
              {validActions.map((action) => {
                const barStyle = getBarStyle(action);
                const actionDate = new Date(action.dueDate || action.scheduledDate!);
                const isOverdue = actionDate < today && action.status !== 'done';

                return (
                  <div key={action.id} className="flex items-center group">
                    {/* Action info */}
                    <div className="w-64 flex-shrink-0 pr-4">
                      <div className="text-sm font-medium line-clamp-1">
                        {action.title}
                      </div>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge 
                          className={`${statusColors[action.status]} text-xs`}
                          variant="secondary"
                        >
                          {action.status === 'todo' ? 'A fazer' :
                           action.status === 'in_progress' ? 'Em andamento' :
                           action.status === 'scheduled' ? 'Agendado' :
                           action.status === 'done' ? 'Concluído' : 'Cancelado'}
                        </Badge>
                        <span className="text-xs text-muted-foreground line-clamp-1">
                          {action.studentName}
                        </span>
                      </div>
                    </div>

                    {/* Timeline */}
                    <div className="flex-1 relative h-12">
                      {/* Today indicator */}
                      {(() => {
                        const todayPos = differenceInDays(today, startDate);
                        const todayPercent = (todayPos / totalDays) * 100;
                        
                        if (todayPercent >= 0 && todayPercent <= 100) {
                          return (
                            <div
                              className="absolute top-0 bottom-0 w-0.5 bg-red-500 z-10"
                              style={{ left: `${todayPercent}%` }}
                            />
                          );
                        }
                        return null;
                      })()}

                      {/* Action bar */}
                      <div
                        className={`absolute top-2 h-8 rounded-md ${statusColors[action.status]} border-l-4 ${priorityColors[action.priority]} opacity-80 hover:opacity-100 transition-opacity cursor-pointer group-hover:scale-105 group-hover:shadow-lg`}
                        style={barStyle}
                        title={`${action.title}\nAluno: ${action.studentName}\nPrazo: ${format(actionDate, "dd/MM/yyyy", { locale: ptBR })}\nResponsável: ${action.assignedUserEmail || "Não atribuído"}`}
                      >
                        <div className="px-2 h-full flex items-center justify-between text-white text-xs font-medium">
                          <span className="truncate">
                            {action.priority === 'urgent' && '🔥 '}
                            {action.title.length > 20 ? action.title.substring(0, 20) + '...' : action.title}
                          </span>
                          {isOverdue && (
                            <span className="ml-2 text-xs">⚠️</span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Legend */}
            <div className="mt-6 pt-4 border-t border-border">
              <div className="flex flex-wrap gap-4 text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-gray-400 rounded"></div>
                  <span>A fazer</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-blue-500 rounded"></div>
                  <span>Em andamento</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-purple-500 rounded"></div>
                  <span>Agendado</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-500 rounded"></div>
                  <span>Concluído</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-0.5 h-3 bg-red-500"></div>
                  <span>Hoje</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
