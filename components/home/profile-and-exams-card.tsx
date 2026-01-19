import { SectionContainer } from "@/components/ui/section-container"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { ChoiceRow } from "@/components/ui/choice-row"
import { Trophy, FileText, Target, Plus } from "lucide-react"

export function ProfileAndExamsCard() {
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
      className="h-full flex flex-col"
    >
      <div className="space-y-8 flex-1 flex flex-col">
        {/* Profile Section */}
        <div className="text-center space-y-6">
          {/* Avatar */}
          <div className="flex justify-center">
            <Avatar className="w-20 h-20 shadow-soft">
              <AvatarFallback className="bg-primary text-white text-2xl font-bold">
                SL
              </AvatarFallback>
            </Avatar>
          </div>

          {/* Name */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900">Sarah Lawal</h3>
            <p className="text-sm font-medium text-gray-500 mt-1">@sl1000</p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-3 gap-4 py-2">
            <StatItem icon={Trophy} label="Rank" value="3rd" />
            <StatItem icon={FileText} label="Tests" value="95" />
            <StatItem icon={Target} label="Score" value="70%" />
          </div>

          <button className="w-full h-12 bg-primary hover:bg-primary/90 text-white font-bold rounded-2xl transition-all shadow-[0_4px_0_rgba(0,0,0,0.1)] active:shadow-[0_2px_0_rgba(0,0,0,0.1)] active:translate-y-[2px]">
            View Profile
          </button>
        </div>

        {/* Divider */}
        <div className="h-px bg-gray-100" />

        {/* Upcoming Exams Section */}
        <div>
          {/* Choice Rows - Duolingo style */}
          <div className="space-y-3">
            {exams.map((exam, i) => (
              <ChoiceRow
                key={i}
                left={
                  <div className="flex flex-col gap-1 min-w-0">
                    <span className="text-xs font-bold text-primary uppercase tracking-wide">{exam.date}</span>
                    <span className="text-base font-bold text-gray-900 truncate">{exam.subject}</span>
                  </div>
                }
                right={
                  <div className="text-right flex-shrink-0 ml-4">
                    <div className="text-xs font-semibold text-gray-900">{exam.type}</div>
                    <div className="text-xs font-medium text-gray-500">{exam.time}</div>
                  </div>
                }
              />
            ))}
          </div>
            
          <button className="w-full mt-4 h-11 bg-white text-gray-900 hover:bg-gray-50 font-semibold rounded-xl transition-all border border-gray-200">
            View Schedules
          </button>
        </div>
      </div>
    </SectionContainer>
  )
}

function StatItem({ icon: Icon, label, value }: { icon: any, label: string, value: string }) {
  return (
    <div className="text-center">
      <Icon className="w-5 h-5 mx-auto mb-2 text-primary" strokeWidth={2.5} />
      <div className="text-xl font-bold text-gray-900">{value}</div>
      <div className="text-xs font-medium text-gray-500">{label}</div>
    </div>
  )
}

