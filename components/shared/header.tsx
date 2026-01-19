import { Bell, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"

export function Header() {
  return (
    <header className="h-20 bg-white px-10 lg:px-12 flex items-center justify-between sticky top-0 z-50 border-b border-gray-200">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          Welcome back, Sarah
        </h1>
        <p className="text-sm font-medium text-gray-500 mt-1">Here's your learning overview</p>
      </div>
      
      <div className="flex items-center gap-4">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" strokeWidth={2.5} />
          <Input 
            placeholder="Search..." 
            className="pl-12 w-64 h-11 bg-gray-50 border-gray-200 rounded-xl text-sm font-medium focus:ring-2 focus:ring-primary/20 focus:bg-white transition-all"
          />
        </div>
        <button className="relative h-11 w-11 flex items-center justify-center hover:bg-gray-100 rounded-xl transition-colors">
          <Bell className="w-5 h-5 text-gray-600" strokeWidth={2.5} />
          <div className="absolute top-2 right-2 h-2 w-2 rounded-full bg-accent border-2 border-white" />
        </button>
      </div>
    </header>
  )
}

