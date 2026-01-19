import { cn } from "@/lib/utils"
import { ReactNode } from "react"

interface SectionContainerProps {
  title?: string
  subtitle?: string
  action?: ReactNode
  children: ReactNode
  className?: string
}

export function SectionContainer({ 
  title, 
  subtitle, 
  action, 
  children,
  className 
}: SectionContainerProps) {
  return (
    <section className={cn(
      // Duolingo-style card: soft shadow, no border, moderate radius
      "rounded-2xl bg-white p-8 shadow-[0_2px_8px_rgba(0,0,0,0.04)] transition-all duration-200 hover:shadow-[0_4px_12px_rgba(0,0,0,0.08)]",
      className
    )}>
      {(title || action) && (
        <div className="flex items-start justify-between gap-6 mb-6">
          <div className="min-w-0">
            {title && (
              <h2 className="text-lg font-bold text-gray-900">
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="text-sm text-gray-500 mt-1">
                {subtitle}
              </p>
            )}
          </div>
          {action && (
            <div className="shrink-0">
              {action}
            </div>
          )}
        </div>
      )}
      {children}
    </section>
  )
}

