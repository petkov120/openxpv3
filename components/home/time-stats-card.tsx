"use client"

import { SectionContainer } from "@/components/ui/section-container"
import { Clock, Target, FileText } from "lucide-react"

export function TimeStatsCard() {
  return (
    <SectionContainer 
      title="Time Stats"
      subtitle="This week's learning activity"
    >
      <div className="space-y-6">
        {/* Hero Metric */}
        <div>
          <div className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">7h 25m</div>
          <p className="text-xs text-gray-500 mt-2">Total time this week</p>
        </div>

        {/* Inset KPI Strip - Duolingo style */}
        <div className="bg-gray-50 rounded-2xl p-4">
          <div className="flex items-center divide-x divide-gray-200">
            <div className="flex-1 px-4 text-center first:pl-0 last:pr-0">
              <div className="flex items-center justify-center gap-2 mb-1">
                <Clock className="w-4 h-4 text-primary/60" strokeWidth={2.5} />
                <div className="text-xl font-bold text-gray-900">2.5h</div>
              </div>
              <div className="text-xs font-medium text-gray-500">Duration</div>
            </div>
            <div className="flex-1 px-4 text-center">
              <div className="flex items-center justify-center gap-2 mb-1">
                <FileText className="w-4 h-4 text-primary/60" strokeWidth={2.5} />
                <div className="text-xl font-bold text-gray-900">40</div>
              </div>
              <div className="text-xs font-medium text-gray-500">Tests</div>
            </div>
            <div className="flex-1 px-4 text-center last:pr-0">
              <div className="flex items-center justify-center gap-2 mb-1">
                <Target className="w-4 h-4 text-accent/70" strokeWidth={2.5} />
                <div className="text-xl font-bold text-gray-900">80%</div>
              </div>
              <div className="text-xs font-medium text-gray-500">Score</div>
            </div>
          </div>
        </div>
      </div>
    </SectionContainer>
  )
}
