"use client"

import { SectionContainer } from "@/components/ui/section-container"
import { cn } from "@/lib/utils"

export function WeeklyActivityCard() {
  const data = [
    { day: "Mon", value: 32 },
    { day: "Tue", value: 62 },
    { day: "Wed", value: 22 },
    { day: "Thu", value: 100 },
    { day: "Fri", value: 52 },
    { day: "Sat", value: 0 },
    { day: "Sun", value: 42 },
  ]

  const maxValue = Math.max(...data.map(d => d.value))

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
      <div className="space-y-3">
        {data.map((d, idx) => {
          const percentage = maxValue > 0 ? (d.value / maxValue) * 100 : 0
          return (
            <div key={`${d.day}-${idx}`} className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-gray-700 w-10">{d.day}</span>
                <span className="font-bold text-gray-900">{d.value}%</span>
              </div>
              <div className="relative h-2.5 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className={cn(
                    "h-full rounded-full transition-all duration-500 ease-out",
                    "bg-blue-500",
                    d.value === 0 && "bg-gray-200"
                  )}
                  style={{ width: `${percentage}%` }}
                />
              </div>
            </div>
          )
        })}
      </div>
    </SectionContainer>
  )
}
