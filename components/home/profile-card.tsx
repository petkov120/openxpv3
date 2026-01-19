import { SectionContainer } from "@/components/ui/section-container"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Trophy, FileText, Target } from "lucide-react"

export function ProfileCard() {
  return (
    <SectionContainer>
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
