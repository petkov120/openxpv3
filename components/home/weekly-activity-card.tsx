"use client"

import { SectionContainer } from "@/components/ui/section-container"
import { cn } from "@/lib/utils"

export function WeeklyActivityCard() {
  const data = [
    { day: "M", value: 32, tone: "info" as const },
    { day: "T", value: 62, tone: "info" as const },
    { day: "W", value: 22, tone: "info" as const },
    { day: "T", value: 100, tone: "highlight" as const }, // highlighted day - fully filled
    { day: "F", value: 52, tone: "info" as const },
    { day: "S", value: 0, tone: "muted" as const }, // empty - no activity
    { day: "S", value: 42, tone: "info" as const },
  ]

  return (
    <SectionContainer 
      title="Weekly activity"
      subtitle="Mon–Sun"
      action={
        <button className="text-sm font-medium text-gray-600 hover:text-primary transition-colors">
          View stats →
        </button>
      }
    >
      <div className="flex items-end justify-between gap-4">
        {data.map((d, idx) => (
          <div key={`${d.day}-${idx}`} className="flex flex-col items-center gap-3">
            {/* Track */}
            <div className="h-24 w-10 rounded-full bg-gray-100 flex items-end overflow-hidden">
              {/* Fill */}
              <div
                className={cn(
                  "w-full rounded-full transition-all",
                  d.tone === "highlight"
                    ? "bg-[#F5C400]"
                    : d.tone === "muted"
                      ? "bg-gray-200"
                      : "bg-gradient-to-t from-primary to-accent"
                )}
                style={{ height: `${Math.max(10, Math.min(100, d.value))}%` }}
              />
            </div>
            <div className="text-xs font-medium text-gray-500">{d.day}</div>
          </div>
        ))}
      </div>
    </SectionContainer>
  )
}
