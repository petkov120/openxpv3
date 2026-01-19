import { cn } from "@/lib/utils"
import { ReactNode } from "react"

interface PillProps {
  children: ReactNode
  variant?: "default" | "primary" | "accent" | "success" | "warning"
  className?: string
}

export function Pill({ children, variant = "default", className }: PillProps) {
  const variants = {
    default: "bg-slate-100 text-slate-700 border-slate-200",
    primary: "bg-primary text-white border-primary",
    accent: "bg-accent text-white border-accent",
    success: "bg-emerald-100 text-emerald-700 border-emerald-200",
    warning: "bg-amber-100 text-amber-700 border-amber-200"
  }
  
  return (
    <span className={cn(
      "inline-flex items-center h-8 px-3 rounded-full text-xs font-bold uppercase tracking-wide border",
      variants[variant],
      className
    )}>
      {children}
    </span>
  )
}

