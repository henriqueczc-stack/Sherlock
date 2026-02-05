"use client";

import { useState } from "react";
import {
  DndContext,
  DragEndEvent,
  DragOverlay,
  DragStartEvent,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  CheckCircle2,
  Circle,
  Clock,
  AlertCircle,
  User,
  TrendingUp
} from "lucide-react";
import { motion } from "framer-motion";
import StudentCardModal from "./StudentCardModal";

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

interface StudentCard {
  student: Student;
  status: 'todo' | 'in_progress' | 'scheduled' | 'done';
  tasks: Task[];
}

interface KanbanByCourseProps {
  students: Student[];
}

type ColumnId = 'todo' | 'in_progress' | 'scheduled' | 'done';

export default function KanbanByCourse({ students }: KanbanByCourseProps) {
  const [selectedCourse, setSelectedCourse] = useState<string>("all");
  const [studentCards, setStudentCards] = useState<Map<string, StudentCard>>(new Map());
  const [activeId, setActiveId] = useState<string | null>(null);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [generatingForStudent, setGeneratingForStudent] = useState<string | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  );

  // Group students by course
  const courses = ["all", ...Array.from(new Set(students.map(s => s.course)))].sort();
  
  const filteredStudents = selectedCourse === "all" 
    ? students 
    : students.filter(s => s.course === selectedCourse);

  // Filter high-risk students (risk_score >= 7)
  const highRiskStudents = filteredStudents.filter(s => s.risk_score >= 7);

  // Kanban columns
  const columns: Array<{ id: ColumnId; title: string; icon: any; color: string }> = [
    { id: 'todo', title: 'A Fazer', icon: Circle, color: 'bg-gray-500' },
    { id: 'in_progress', title: 'Em Andamento', icon: Clock, color: 'bg-blue-500' },
    { id: 'scheduled', title: 'Agendado', icon: AlertCircle, color: 'bg-purple-500' },
    { id: 'done', title: 'Concluído', icon: CheckCircle2, color: 'bg-green-500' },
  ];

  const handleCardClick = (student: Student) => {
    setSelectedStudent(student);
    setIsModalOpen(true);
  };

  const generateTasksWithAI = async (student: Student) => {
    setGeneratingForStudent(student.id);
    
    try {
      const response = await fetch('/api/action-plans/generate-tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ student_id: student.id }),
      });

      const data = await response.json();

      if (data.success && data.tasks) {
        const currentCard = studentCards.get(student.id);
        const newCard: StudentCard = {
          student,
          status: currentCard?.status || 'todo',
          tasks: data.tasks,
        };

        setStudentCards(prev => new Map(prev).set(student.id, newCard));
      } else {
        alert(`Erro: ${data.error || 'Falha ao gerar tarefas'}`);
      }
    } catch (error) {
      console.error('Error generating tasks:', error);
      alert('Erro ao gerar tarefas com IA');
    } finally {
      setGeneratingForStudent(null);
    }
  };

  const handleToggleTask = (studentId: string, taskId: string) => {
    setStudentCards(prev => {
      const newMap = new Map(prev);
      const card = newMap.get(studentId);
      
      if (card) {
        const updatedTasks = card.tasks.map(task =>
          task.id === taskId ? { ...task, completed: !task.completed } : task
        );
        
        newMap.set(studentId, { ...card, tasks: updatedTasks });
      }
      
      return newMap;
    });
  };

  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(event.active.id as string);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    
    if (!over) {
      setActiveId(null);
      return;
    }

    const studentId = active.id as string;
    const newStatus = over.id as ColumnId;

    if (columns.find(col => col.id === newStatus)) {
      setStudentCards(prev => {
        const newMap = new Map(prev);
        const student = highRiskStudents.find(s => s.id === studentId);
        
        if (student) {
          const existingCard = newMap.get(studentId);
          const updatedCard: StudentCard = existingCard 
            ? { ...existingCard, status: newStatus }
            : { student, status: newStatus, tasks: [] };
          
          newMap.set(studentId, updatedCard);
        }
        
        return newMap;
      });
    }

    setActiveId(null);
  };

  const getStudentsByStatus = (status: ColumnId) => {
    return highRiskStudents.filter(student => {
      const card = studentCards.get(student.id);
      return card ? card.status === status : status === 'todo';
    });
  };

  const getRiskColor = (score: number) => {
    if (score >= 9) return 'destructive';
    if (score >= 7) return 'default';
    return 'secondary';
  };

  const activeStudent = activeId ? highRiskStudents.find(s => s.id === activeId) : null;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Kanban por Curso</h2>
        <p className="text-muted-foreground mt-1">
          Arraste os cards para mover alunos entre os status
        </p>
      </div>

      {/* Course Filter */}
      <Card>
        <CardHeader>
          <CardTitle>Selecionar Curso</CardTitle>
        </CardHeader>
        <div className="px-6 pb-6">
          <Tabs value={selectedCourse} onValueChange={setSelectedCourse}>
            <TabsList className="flex-wrap h-auto">
              {courses.map((course) => {
                const count = course === "all" 
                  ? highRiskStudents.length 
                  : highRiskStudents.filter(s => s.course === course).length;
                
                return (
                  <TabsTrigger key={course} value={course}>
                    {course === "all" ? "Todos" : course} ({count})
                  </TabsTrigger>
                );
              })}
            </TabsList>
          </Tabs>
        </div>
      </Card>

      {/* Statistics */}
      <div className="grid grid-cols-4 gap-4">
        {columns.map(column => {
          const count = getStudentsByStatus(column.id).length;
          return (
            <Card key={column.id}>
              <CardHeader className="pb-2">
                <CardDescription>{column.title}</CardDescription>
                <div className="text-3xl font-bold">{count}</div>
              </CardHeader>
            </Card>
          );
        })}
      </div>

      {/* Kanban Board */}
      <DndContext
        sensors={sensors}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
      >
        <div className="grid grid-cols-4 gap-4">
          {columns.map(column => {
            const Icon = column.icon;
            const studentsInColumn = getStudentsByStatus(column.id);

            return (
              <div
                key={column.id}
                id={column.id}
                className="space-y-4"
                style={{ minHeight: '500px' }}
              >
                {/* Column Header */}
                <Card className={`${column.color} text-white`}>
                  <CardHeader className="pb-3">
                    <div className="flex items-center gap-2">
                      <Icon className="size-5" />
                      <div className="text-lg font-semibold">{column.title}</div>
                      <Badge variant="secondary" className="ml-auto">
                        {studentsInColumn.length}
                      </Badge>
                    </div>
                  </CardHeader>
                </Card>

                {/* Droppable Area */}
                <div
                  className="space-y-3"
                  onDragOver={(e) => {
                    e.preventDefault();
                    e.dataTransfer.dropEffect = "move";
                  }}
                  onDrop={(e) => {
                    e.preventDefault();
                    const studentId = e.dataTransfer.getData("text/plain");
                    
                    setStudentCards(prev => {
                      const newMap = new Map(prev);
                      const student = highRiskStudents.find(s => s.id === studentId);
                      
                      if (student) {
                        const existingCard = newMap.get(studentId);
                        const updatedCard: StudentCard = existingCard 
                          ? { ...existingCard, status: column.id }
                          : { student, status: column.id, tasks: [] };
                        
                        newMap.set(studentId, updatedCard);
                      }
                      
                      return newMap;
                    });
                  }}
                >
                  {studentsInColumn.map(student => {
                    const card = studentCards.get(student.id);
                    const tasksCount = card?.tasks.length || 0;

                    return (
                      <div
                        key={student.id}
                        draggable
                        onDragStart={(e: React.DragEvent<HTMLDivElement>) => {
                          e.dataTransfer.effectAllowed = "move";
                          e.dataTransfer.setData("text/plain", student.id);
                          setActiveId(student.id);
                        }}
                        onDragEnd={() => setActiveId(null)}
                        className={`cursor-move ${activeId === student.id ? 'opacity-50' : ''}`}
                      >
                        <Card 
                          className="relative hover:shadow-lg transition-all"
                          onClick={() => handleCardClick(student)}
                        >
                          {/* Student Avatar Placeholder */}
                          <div className="relative w-full h-24 bg-gradient-to-br from-primary/20 to-primary/5 overflow-hidden">
                            <div className="absolute inset-0 flex items-center justify-center">
                              <User className="size-12 text-primary/40" />
                            </div>
                            <div className="absolute top-2 right-2">
                              <Badge variant={getRiskColor(student.risk_score)}>
                                {student.risk_score.toFixed(1)}
                              </Badge>
                            </div>
                          </div>

                          <CardHeader>
                            <CardTitle className="text-base line-clamp-1">
                              {student.name}
                            </CardTitle>
                            <CardDescription className="text-xs line-clamp-1">
                              {student.email}
                            </CardDescription>
                          </CardHeader>

                          <CardFooter className="flex-col gap-2 items-start">
                            <div className="flex items-center gap-2 text-xs text-muted-foreground w-full">
                              <TrendingUp className="size-3" />
                              <span>Freq: {student.attendance?.toFixed(0) || 'N/A'}%</span>
                              <span>•</span>
                              <span>Nota: {student.grades?.toFixed(1) || 'N/A'}</span>
                            </div>

                            {tasksCount > 0 && (
                              <Badge variant="outline" className="text-xs">
                                {tasksCount} tarefas
                              </Badge>
                            )}
                          </CardFooter>
                        </Card>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        <DragOverlay>
          {activeStudent && (
            <Card className="w-64 opacity-90 shadow-2xl">
              <div className="relative w-full h-24 bg-gradient-to-br from-primary/20 to-primary/5">
                <div className="absolute inset-0 flex items-center justify-center">
                  <User className="size-12 text-primary/40" />
                </div>
              </div>
              <CardHeader>
                <CardTitle className="text-base">{activeStudent.name}</CardTitle>
              </CardHeader>
            </Card>
          )}
        </DragOverlay>
      </DndContext>

      {/* Student Modal */}
      {selectedStudent && (
        <StudentCardModal
          student={selectedStudent}
          tasks={studentCards.get(selectedStudent.id)?.tasks || []}
          isOpen={isModalOpen}
          onClose={() => {
            setIsModalOpen(false);
            setSelectedStudent(null);
          }}
          onGenerateTasks={() => generateTasksWithAI(selectedStudent)}
          isGenerating={generatingForStudent === selectedStudent.id}
          onToggleTask={(taskId) => handleToggleTask(selectedStudent.id, taskId)}
        />
      )}
    </div>
  );
}
