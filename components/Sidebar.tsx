"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { 
  LayoutDashboard, 
  Users, 
  UploadCloud, 
  ListTodo, 
  Settings, 
  LogOut,
  GraduationCap,
  FlaskConical,
  Grid3x3
} from "lucide-react";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "@/components/ThemeToggle";

const menuItems = [
  { name: "Visão Geral", icon: LayoutDashboard, href: "/dashboard" },
  { name: "Alunos", icon: Users, href: "/dashboard/students" },
  { name: "Heatmap de Criticidade", icon: Grid3x3, href: "/dashboard/heatmap" },
  { name: "Laboratório de Dados", icon: UploadCloud, href: "/dashboard/upload" },
  { name: "Ambiente de Simulação", icon: FlaskConical, href: "/dashboard/simulation" },
  { name: "Plano de Ação", icon: ListTodo, href: "/dashboard/actions" },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="h-screen w-64 border-r border-border bg-card flex flex-col fixed left-0 top-0 z-50">
      {/* Brand */}
      <div className="p-6">
        <div className="flex items-center gap-3">
          <div className="relative w-6 h-10">
             <Image src="/logo.png" alt="Hustly Logo" fill className="object-contain" />
          </div>
          <span className="font-bold text-xl tracking-tight text-foreground">Sherlock</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-4 space-y-1">
        {menuItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200",
                isActive 
                  ? "bg-primary/10 text-primary border border-primary/20 shadow-sm" 
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/10"
              )}
            >
              <item.icon className={cn("size-5", isActive ? "text-primary" : "text-gray-500")} />
              {item.name}
            </Link>
          );
        })}
      </nav>

      {/* Bottom Actions */}
      <div className="p-4 border-t border-border">
        <ThemeToggle />
      </div>
    </div>
  );
}
