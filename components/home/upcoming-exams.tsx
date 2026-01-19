import { SectionContainer } from "@/components/ui/section-container"
import { Button } from "@/components/ui/button"
import { ChoiceRow } from "@/components/ui/choice-row"
import { Plus } from "lucide-react"

export function UpcomingExams() {
  const exams = [
    { date: "Aug 21", subject: "Mathematics", type: "WAEC", time: "9:30 AM - 12 PM" },
    { date: "Aug 22", subject: "Physics", type: "JAMB", time: "2:00 PM - 5:00 PM" },
    { date: "Aug 23", subject: "Chemistry", type: "JAMB", time: "9:00 AM - 11:00 AM" },
  ]

  return (
    <SectionContainer 
      title="Upcoming Exams"
      action={
        <button className="h-9 w-9 rounded-lg flex items-center justify-center text-gray-400 hover:text-primary hover:bg-gray-100 transition-all">
          <Plus className="w-4 h-4" />
        </button>
      }
    >
      {/* Choice Rows - Duolingo style */}
      <div className="space-y-3">
        {exams.map((exam, i) => (
          <ChoiceRow
            key={i}
            left={
              <span>
                <span className="text-xs font-medium text-gray-500 mr-2">{exam.date}</span>
                {exam.subject}
              </span>
            }
            right={`${exam.type} • ${exam.time}`}
          />
        ))}
      </div>
        
      <button className="w-full mt-4 h-11 bg-white text-gray-900 hover:bg-gray-50 font-semibold rounded-xl transition-all border border-gray-200">
        View Schedules
      </button>
    </SectionContainer>
  )
}
