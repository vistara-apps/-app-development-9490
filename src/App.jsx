import React, { useState } from 'react'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import Dashboard from './components/Dashboard'
import MarketScanner from './components/MarketScanner'
import PlaybookGenerator from './components/PlaybookGenerator'
import SupplierInsights from './components/SupplierInsights'
import RiskAssessment from './components/RiskAssessment'

function App() {
  const [activeView, setActiveView] = useState('dashboard')
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)

  const renderActiveView = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard />
      case 'scanner':
        return <MarketScanner />
      case 'playbooks':
        return <PlaybookGenerator />
      case 'suppliers':
        return <SupplierInsights />
      case 'risk':
        return <RiskAssessment />
      default:
        return <Dashboard />
    }
  }

  return (
    <div className="min-h-screen bg-dark-bg text-dark-text">
      <Navbar />
      <div className="flex">
        <Sidebar 
          activeView={activeView}
          setActiveView={setActiveView}
          collapsed={sidebarCollapsed}
          setCollapsed={setSidebarCollapsed}
        />
        <main className={`flex-1 transition-all duration-200 ${
          sidebarCollapsed ? 'ml-16' : 'ml-64'
        }`}>
          <div className="p-6">
            {renderActiveView()}
          </div>
        </main>
      </div>
    </div>
  )
}

export default App