import { WeeklyActivityCard } from "./weekly-activity-card"
import { TimeStatsCard } from "./time-stats-card"
import { LeaderboardCard } from "./leaderboard-card"
import { ProfileAndExamsCard } from "./profile-and-exams-card"

interface HomeDashboardProps {
  showProfile?: boolean
  showExams?: boolean
  showWeeklyActivity?: boolean
  showTimeStats?: boolean
  showLeaderboard?: boolean
}

export function HomeDashboard({
  showProfile = true,
  showExams = true,
  showWeeklyActivity = true,
  showTimeStats = true,
  showLeaderboard = true,
}: HomeDashboardProps = {}) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 lg:gap-20">
      {/* Main Content - 2 columns */}
      <div className="lg:col-span-2 space-y-16 lg:space-y-20">
        {/* Two cards side by side for weekly activity and stats */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {showWeeklyActivity && <WeeklyActivityCard />}
          {showTimeStats && <TimeStatsCard />}
        </div>
        {showLeaderboard && <LeaderboardCard />}
      </div>
      
      {/* Right Sidebar - 1 column */}
      <div className="flex flex-col">
        {(showProfile || showExams) && <ProfileAndExamsCard />}
      </div>
    </div>
  )
}

// Export individual components for custom compositions
export { WeeklyActivityCard } from "./weekly-activity-card"
export { TimeStatsCard } from "./time-stats-card"
export { LeaderboardCard } from "./leaderboard-card"
export { ProfileCard } from "./profile-card"
export { UpcomingExams } from "./upcoming-exams"

