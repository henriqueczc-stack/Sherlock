"use client";

import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface MetricCardProps {
  label: string;
  value: string | number;
  change?: string;
  trend?: "up" | "down" | "neutral";
  icon: LucideIcon;
  color?: "primary" | "secondary" | "risk-high" | "risk-medium";
}

export function MetricCard({ label, value, change, trend, icon: Icon, color = "primary" }: MetricCardProps) {
  const colorStyles = {
    primary: "from-primary/20 to-primary/5 text-primary border-primary/20",
    secondary: "from-secondary/20 to-secondary/5 text-secondary border-secondary/20",
    "risk-high": "from-red-500/20 to-red-500/5 text-red-500 border-red-500/20",
    "risk-medium": "from-orange-500/20 to-orange-500/5 text-orange-500 border-orange-500/20",
  };

  return (
    <div className={cn(
      "glass p-6 rounded-2xl border border-white/5 relative overflow-hidden group hover:-translate-y-1 transition-transform duration-300",
      // "hover:border-opacity-50"
    )}>
      {/* Background Icon Watermark */}
      <Icon className={cn("absolute -right-4 -bottom-4 size-24 opacity-5 group-hover:opacity-10 transition-opacity rotate-12", colorStyles[color].split(" ")[2])} />
      
      <div className="flex justify-between items-start mb-4">
        <div className={cn("p-3 rounded-xl bg-gradient-to-br border", colorStyles[color])}>
          <Icon className="size-6" />
        </div>
        {change && (
          <span className={cn(
            "text-xs font-semibold px-2 py-1 rounded-full border",
            trend === "up" ? "bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/20" : 
            trend === "down" ? "bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20" : 
            "bg-muted text-muted-foreground border-border"
          )}>
            {change}
          </span>
        )}
      </div>
      
      <div>
        <p className="text-muted-foreground text-sm font-medium mb-1 uppercase tracking-wider">{label}</p>
        <h3 className="text-3xl font-bold text-foreground tracking-tight">{value}</h3>
      </div>
    </div>
  );
}
