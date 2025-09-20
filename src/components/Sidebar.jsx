import React from 'react'
import { 
  LayoutDashboard, 
  Search, 
  BookOpen, 
  Truck, 
  AlertTriangle, 
  ChevronLeft,
  ChevronRight
} from 'lucide-react'

const Sidebar = ({ activeView, setActiveView, collapsed, setCollapsed }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'scanner', label: 'Market Scanner', icon: Search },
    { id: 'playbooks', label: 'Playbooks', icon: BookOpen },
    { id: 'suppliers', label: 'Suppliers', icon: Truck },
    { id: 'risk', label: 'Risk Assessment', icon: AlertTriangle },
  ]

  return (
    <div className={`fixed left-0 top-16 h-[calc(100vh-4rem)] bg-dark-surface border-r border-dark-border transition-all duration-200 z-40 ${
      collapsed ? 'w-16' : 'w-64'
    }`}>
      <div className="p-4">
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="w-full flex items-center justify-center p-2 hover:bg-dark-bg rounded-lg transition-colors mb-4"
        >
          {collapsed ? (
            <ChevronRight className="w-5 h-5 text-dark-muted" />
          ) : (
            <ChevronLeft className="w-5 h-5 text-dark-muted" />
          )}
        </button>
        
        <nav className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon
            const isActive = activeView === item.id
            
            return (
              <button
                key={item.id}
                onClick={() => setActiveView(item.id)}
                className={`w-full flex items-center p-3 rounded-lg transition-colors ${
                  isActive 
                    ? 'bg-accent text-white' 
                    : 'hover:bg-dark-bg text-dark-muted hover:text-dark-text'
                }`}
                title={collapsed ? item.label : ''}
              >
                <Icon className="w-5 h-5 flex-shrink-0" />
                {!collapsed && (
                  <span className="ml-3 text-sm font-medium">{item.label}</span>
                )}
              </button>
            )
          })}
        </nav>
      </div>
    </div>
  )
}

export default Sidebar