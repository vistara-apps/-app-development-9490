import React from 'react'
import { Bell, Search, User } from 'lucide-react'

const Navbar = () => {
  return (
    <nav className="bg-dark-surface border-b border-dark-border px-6 py-4 flex items-center justify-between">
      <div className="flex items-center space-x-4">
        <h1 className="text-xl font-bold text-white">Niche Scout AI</h1>
        <div className="hidden md:flex items-center bg-dark-bg rounded-lg px-3 py-2 w-96">
          <Search className="w-4 h-4 text-dark-muted mr-2" />
          <input
            type="text"
            placeholder="Search markets, niches, or locations..."
            className="bg-transparent border-none outline-none text-sm text-dark-text w-full"
          />
        </div>
      </div>
      
      <div className="flex items-center space-x-4">
        <div className="bg-accent text-white px-3 py-1 rounded-full text-sm font-medium">
          Pro Plan
        </div>
        <button className="p-2 hover:bg-dark-bg rounded-lg transition-colors">
          <Bell className="w-5 h-5 text-dark-muted" />
        </button>
        <button className="p-2 hover:bg-dark-bg rounded-lg transition-colors">
          <User className="w-5 h-5 text-dark-muted" />
        </button>
      </div>
    </nav>
  )
}

export default Navbar