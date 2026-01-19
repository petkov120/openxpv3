import { SectionContainer } from "@/components/ui/section-container"
import { ChoiceRow } from "@/components/ui/choice-row"
import { ArrowUp, ArrowDown } from "lucide-react"
import { cn } from "@/lib/utils"

export function LeaderboardCard() {
  const leaders = [
    { rank: 1, name: "Mathew Samson", points: 3900, score: 78, trend: "up", change: 2 },
    { rank: 2, name: "Felix Adara", points: 3500, score: 75, trend: "down", change: 1 },
    { rank: 3, name: "Sarah Lawal", points: 3000, score: 70, trend: null, change: null },
    { rank: 4, name: "Idris Micheal", points: 2900, score: 69, trend: null, change: null },
    { rank: 5, name: "Jamiu Alone", points: 2000, score: 50, trend: null, change: null },
  ]

  return (
    <SectionContainer 
      title="Leaderboard"
      action={
        <button className="text-sm font-medium text-gray-600 hover:text-primary transition-colors">
          View all →
        </button>
      }
    >
      {/* Choice Rows - Duolingo style */}
      <div className="space-y-4">
        {leaders.map((leader) => (
          <ChoiceRow
            key={leader.rank}
            left={
              <span>
                <span className="text-sm font-medium text-gray-500 mr-3">{leader.rank}</span>
                {leader.name}
              </span>
            }
            right={
              <span>
                {leader.points.toLocaleString()} • {leader.score}%
                {leader.trend && (
                  <span className={cn(
                    "ml-2 inline-flex items-center gap-1",
                    leader.trend === "up" ? "text-green-600" : "text-red-500"
                  )}>
                    {leader.trend === "up" ? <ArrowUp className="w-3 h-3" strokeWidth={2.5} /> : <ArrowDown className="w-3 h-3" strokeWidth={2.5} />}
                    {leader.change}
                  </span>
                )}
              </span>
            }
          />
        ))}
      </div>
    </SectionContainer>
  )
}
