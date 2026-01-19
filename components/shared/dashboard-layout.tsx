import { Sidebar } from "./sidebar"
import { Header } from "./header"
import { ReactNode } from "react"

interface DashboardLayoutProps {
  children: ReactNode
  showSidebar?: boolean
  showHeader?: boolean
  className?: string
}

export function DashboardLayout({
  children,
  showSidebar = true,
  showHeader = true,
  className = "",
}: DashboardLayoutProps) {
  return (
    <div className="min-h-screen bg-[#F7F8FF]">
      <div className="flex h-screen overflow-hidden">
        {showSidebar && <Sidebar />}
        
        <div className="flex-1 flex flex-col overflow-hidden">
          {showHeader && <Header />}
          
          <div className={`flex-1 overflow-y-auto p-16 lg:p-20 ${className}`}>
            <div className="max-w-[1800px] mx-auto">
              {children}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

