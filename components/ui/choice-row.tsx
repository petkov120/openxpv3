import { cn } from "@/lib/utils"
import { ReactNode } from "react"

interface ChoiceRowProps {
  left: ReactNode
  right: ReactNode
  onClick?: () => void
  className?: string
}

export function ChoiceRow({ left, right, onClick, className }: ChoiceRowProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "w-full flex items-center justify-between",
        "rounded-2xl border border-gray-200 bg-white",
        "px-6 py-5 text-left",
        "shadow-[0_1px_3px_rgba(0,0,0,0.06)]",
        "hover:shadow-[0_4px_8px_rgba(0,0,0,0.08)]",
        "hover:bg-gray-50",
        "transition-all duration-150",
        className
      )}
    >
      <div className="flex-1 min-w-0">{left}</div>
      <div className="flex-shrink-0">{right}</div>
    </button>
  )
}

