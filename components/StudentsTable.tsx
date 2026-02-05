"use client";

import { useState } from "react";
import { Search, Mail, Calendar, MoreVertical } from "lucide-react";
import { cn } from "@/lib/utils";

interface StudentsTableProps {
  initialStudents: any[];
}

export default function StudentsTable({ initialStudents }: StudentsTableProps) {
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  const filteredStudents = initialStudents.filter(student => {
    const matchesSearch = (student.name?.toLowerCase() || "").includes(search.toLowerCase()) || 
                          (student.course?.toLowerCase() || "").includes(search.toLowerCase());
    
    if (!matchesSearch) return false;

    if (filter === "high") return student.riskLevel === "HIGH";
    if (filter === "medium") return student.riskLevel === "MEDIUM";
    if (filter === "low") return student.riskLevel === "LOW";
    return true;
  });

  return (
    <div className="space-y-8">
      {/* Controls */}
      <div className="flex flex-col md:flex-row justify-between gap-4">
        <div className="flex gap-2 p-1 bg-muted/20 rounded-xl border border-border w-fit">
          <button 
            onClick={() => setFilter("all")}
            className={cn("px-4 py-2 rounded-lg text-sm font-medium transition-all", filter === "all" ? "bg-white shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground")}
          >
            Todos
          </button>
          <button 
            onClick={() => setFilter("high")}
            className={cn("px-4 py-2 rounded-lg text-sm font-medium transition-all", filter === "high" ? "bg-red-500/10 text-red-600 shadow-sm border border-red-500/20" : "text-muted-foreground hover:text-red-500")}
          >
            Alto Risco
          </button>
          <button 
            onClick={() => setFilter("medium")}
            className={cn("px-4 py-2 rounded-lg text-sm font-medium transition-all", filter === "medium" ? "bg-orange-500/10 text-orange-600 shadow-sm border border-orange-500/20" : "text-muted-foreground hover:text-orange-500")}
          >
            Médio
          </button>
          <button 
            onClick={() => setFilter("low")}
            className={cn("px-4 py-2 rounded-lg text-sm font-medium transition-all", filter === "low" ? "bg-green-500/10 text-green-600 shadow-sm border border-green-500/20" : "text-muted-foreground hover:text-green-500")}
          >
            Baixo
          </button>
        </div>

        <div className="relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-primary transition-colors size-4" />
          <input 
            type="text" 
            placeholder="Buscar por aluno ou curso..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full md:w-80 bg-white border border-border rounded-xl pl-10 pr-4 py-2.5 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 transition-all text-sm shadow-sm"
          />
        </div>
      </div>

      {/* Table */}
      <div className="glass rounded-2xl border border-border overflow-hidden bg-white/50">
        <table className="w-full text-left">
          <thead className="bg-muted/30 text-muted-foreground text-xs uppercase font-semibold">
            <tr>
              <th className="p-4 pl-6">Aluno</th>
              <th className="p-4">Curso</th>
              <th className="p-4 text-center">Score de Risco</th>
              <th className="p-4 text-center">Presença</th>
              <th className="p-4 text-center">Último Acesso</th>
              <th className="p-4 text-center">Status</th>
              <th className="p-4 text-right pr-6">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {filteredStudents.map((student) => (
              <tr key={student.id} className="group hover:bg-muted/30 transition-colors">
                <td className="p-4 pl-6">
                  <div className="flex items-center gap-3">
                    <div className="size-10 rounded-full bg-gradient-to-tr from-gray-200 to-gray-100 flex items-center justify-center text-sm font-bold text-gray-700 border border-border">
                      {student.name ? student.name.charAt(0) : '?'}
                    </div>
                    <div>
                         <p className="font-medium text-foreground">{student.name}</p>
                         <p className="text-xs text-muted-foreground">ID: {student.studentId}</p>
                    </div>
                  </div>
                </td>
                <td className="p-4 text-sm text-muted-foreground">{student.course}</td>
                <td className="p-4 text-center">
                  <div className="inline-flex items-center justify-center size-10 rounded-full bg-white border border-border relative">
                     {/* Circular indicator mock */}
                     <svg className="absolute inset-0 w-full h-full -rotate-90">
                       <circle cx="20" cy="20" r="18" stroke="currentColor" className="text-muted/20" strokeWidth="3" fill="none" />
                       <circle 
                         cx="20" cy="20" r="18" 
                         stroke={student.riskScore >= 70 ? "#ef4444" : student.riskScore >= 40 ? "#f97316" : "#22c55e"}
                         strokeWidth="3" 
                         fill="none" 
                         strokeDasharray="113" 
                         strokeDashoffset={113 - (113 * student.riskScore / 100)}
                         className="transition-all duration-1000 ease-out"
                       />
                     </svg>
                     <span className={cn(
                       "text-xs font-bold",
                       student.riskScore >= 70 ? "text-red-600" : student.riskScore >= 40 ? "text-orange-600" : "text-green-600"
                     )}>
                       {student.riskScore}
                     </span>
                  </div>
                </td>
                <td className="p-4 text-center text-sm text-foreground">{student.attendance}%</td>
                <td className="p-4 text-center text-sm text-muted-foreground">
                    {student.updatedAt ? new Date(student.updatedAt).toLocaleDateString() : '-'}
                </td>
                 <td className="p-4 text-center">
                       <span className={cn(
                         "text-xs font-medium px-2.5 py-1 rounded-full border",
                         student.status === "PENDING" ? "bg-red-500/10 text-red-600 border-red-500/20" :
                         student.status === "CONTACTED" ? "bg-blue-500/10 text-blue-600 border-blue-500/20" :
                         student.status === "RESOLVED" ? "bg-green-500/10 text-green-600 border-green-500/20" :
                         "bg-orange-500/10 text-orange-600 border-orange-500/20"
                       )}>
                         {student.status}
                       </span>
                </td>
                <td className="p-4 text-right pr-6">
                  <div className="flex justify-end gap-2 opacity-50 group-hover:opacity-100 transition-opacity">
                    <button className="p-2 hover:bg-muted rounded-lg text-muted-foreground hover:text-foreground transition-colors" title="Contatar">
                       <Mail className="size-4" />
                    </button>
                    <button className="p-2 hover:bg-muted rounded-lg text-muted-foreground hover:text-foreground transition-colors" title="Agendar">
                       <Calendar className="size-4" />
                    </button>
                    <button className="p-2 hover:bg-muted rounded-lg text-muted-foreground hover:text-foreground transition-colors">
                       <MoreVertical className="size-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        
        {filteredStudents.length === 0 && (
            <div className="p-12 text-center text-muted-foreground">
                Nenhum aluno encontrado com os filtros atuais.
            </div>
        )}
      </div>
    </div>
  );
}
