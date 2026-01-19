"use client"

import { Home, BookOpen, Trophy, Settings, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { cn } from "@/lib/utils"
import { useState } from "react"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

const navigation = [
  {
    id: "home",
    name: "Home",
    icon: Home,
    subItems: [
      { name: "Dashboard", href: "/" },
      { name: "Analytics", href: "/analytics" },
      { name: "Overview", href: "/overview" },
    ],
  },
  {
    id: "learning",
    name: "Learning",
    icon: BookOpen,
    subItems: [
      { name: "My Courses", href: "/courses" },
      { name: "Tests", href: "/tests" },
      { name: "Progress", href: "/progress" },
    ],
  },
  {
    id: "leaderboard",
    name: "Leaderboard",
    icon: Trophy,
    subItems: [
      { name: "Global Ranks", href: "/leaderboard/global" },
      { name: "My Network", href: "/leaderboard/network" },
      { name: "Achievements", href: "/achievements" },
    ],
  },
  {
    id: "settings",
    name: "Settings",
    icon: Settings,
    subItems: [
      { name: "Profile", href: "/settings/profile" },
      { name: "Preferences", href: "/settings/preferences" },
      { name: "Security", href: "/settings/security" },
    ],
  },
]

export function Sidebar() {
  const [activeSection, setActiveSection] = useState<string | null>("home")
  const [isDrawerOpen, setIsDrawerOpen] = useState(true)

  const handleSectionClick = (sectionId: string) => {
    if (activeSection === sectionId) {
      // toggle drawer only (don’t null out activeSection)
      setIsDrawerOpen((v) => !v)
      return
    }
    setActiveSection(sectionId)
    setIsDrawerOpen(true)
  }

  const active = navigation.find((s) => s.id === activeSection)

  return (
    <TooltipProvider delayDuration={0}>
      <div className="flex h-full">
        {/* Mini Icon Sidebar */}
        <aside className="w-16 lg:w-20 bg-primary border-r border-primary/20 flex flex-col items-center pt-0 pb-6 lg:pb-8">
          {/* Logo */}
          <div className="h-20 flex items-center justify-center">
            <div className="w-12 h-12 lg:w-14 lg:h-14 bg-white/15 rounded-xl flex items-center justify-center border border-white/15 overflow-hidden">
              <img
                src="/images/cool-1.png"
                alt="Logo"
                className="w-full h-full object-contain"
                style={{ imageRendering: 'crisp-edges' }}
              />
            </div>
          </div>

          {/* Icon Navigation */}
          <nav className="flex flex-col gap-3 lg:gap-4 w-full px-2 pt-3 lg:pt-4">
            {navigation.map((item) => {
              const Icon = item.icon
              const isActive = activeSection === item.id

              return (
                <Tooltip key={item.id}>
                  <TooltipTrigger asChild>
                    <button
                      type="button"
                      onClick={() => handleSectionClick(item.id)}
                      className={cn(
                        "w-14 h-14 lg:w-16 lg:h-16 rounded-xl relative grid place-items-center",
                        "transition-transform duration-200",
                        "bg-transparent",                 // always transparent
                        "text-white/80 hover:text-white", // color only
                        "focus:outline-none focus-visible:ring-2 focus-visible:ring-white/25 focus-visible:ring-offset-0",
                        "hover:bg-transparent active:bg-transparent", // hard kill backgrounds
                        isActive && "text-white"
                      )}
                    >
                      <Icon className="w-5 h-5 text-current" />
                      {isActive && (
                        <span className="absolute left-0 top-1/2 -translate-y-1/2 -ml-2 h-6 w-1 rounded-r-full bg-white/90" />
                      )}
                    </button>

                  </TooltipTrigger>

                  <TooltipContent side="right" sideOffset={10} className="z-50 ml-2">
                    <p className="font-bold text-xs">{item.name}</p>
                  </TooltipContent>
                </Tooltip>
              )
            })}
          </nav>
        </aside>

        {/* Drawer */}
        <div
          className={cn(
            // KEY: flex-none + min-w-0 fixes shrink/close in flex layouts
            "flex-none min-w-0 bg-[#FBFCFF] border-r border-[rgba(15,23,42,0.06)] overflow-hidden transition-[width] duration-300 ease-in-out",
            "shadow-[4px_0_16px_rgba(0,0,0,0.08)]",
            isDrawerOpen && activeSection ? "w-80" : "w-0"
          )}
        >
          {activeSection && (
            <div className="w-full h-full flex flex-col">
              {/* Drawer Header */}
              <div className="h-20 flex items-center justify-between px-8 lg:px-10 border-b border-[rgba(15,23,42,0.06)]">
                <div className="flex items-center gap-4">
                  {active?.icon ? <active.icon className="w-6 h-6 text-primary" /> : null}
                  <h3 className="font-bold text-lg text-slate-900 leading-tight">
                    {active?.name}
                  </h3>
                </div>

                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsDrawerOpen(false)}
                  className="h-10 w-10 hover:bg-slate-100 rounded-lg"
                >
                  <ChevronRight className="w-5 h-5 text-slate-400 rotate-180" />
                </Button>
              </div>

              {/* Drawer Content */}
              <ScrollArea className="flex-1">
                <nav className="px-6 lg:px-8 pt-3 lg:pt-4 pb-6 lg:pb-8 space-y-3 lg:space-y-4">
                  {active?.subItems.map((subItem) => (
                    <Button
                      key={subItem.name}
                      variant="ghost"
                      className={cn(
                        "group w-full justify-start h-12 lg:h-14 text-sm lg:text-base font-bold text-slate-700 rounded-xl transition-all duration-200 ease-out relative overflow-hidden px-4 lg:px-6",
                        "hover:bg-primary/10 hover:text-primary hover:-translate-y-[1px] active:translate-y-0"
                      )}
                    >
                      <span className="absolute left-0 top-1/2 -translate-y-1/2 h-6 w-1 rounded-r-full bg-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                      {subItem.name}
                    </Button>
                  ))}
                </nav>
              </ScrollArea>
            </div>
          )}
        </div>
      </div>
    </TooltipProvider>
  )
}
