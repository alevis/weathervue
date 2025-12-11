import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface WeatherCardProps {
  title: string;
  icon?: ReactNode;
  children: ReactNode;
  className?: string;
  gradient?: boolean;
}

export function WeatherCard({ title, icon, children, className, gradient }: WeatherCardProps) {
  return (
    <div
      className={cn(
        "rounded-xl p-6 transition-all duration-300 hover:shadow-lg",
        gradient 
          ? "glass-card" 
          : "bg-card border border-border",
        "animate-fade-in",
        className
      )}
    >
      <div className="flex items-center gap-2 mb-4">
        {icon && <span className="text-primary">{icon}</span>}
        <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wide">
          {title}
        </h3>
      </div>
      {children}
    </div>
  );
}
