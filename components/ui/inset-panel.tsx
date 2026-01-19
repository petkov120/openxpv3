import { cn } from "@/lib/utils"
import { ReactNode } from "react"

interface InsetPanelProps {
  children: ReactNode
  className?: string
}

export function InsetPanel({ children, className }: InsetPanelProps) {
  return (
    <div className={cn(
      "rounded-[20px] bg-[#F3F5FF] p-4 border border-[rgba(15,23,42,0.04)]",
      className
    )}>
      {children}
    </div>
  )
}

