import React from 'react'
import Card from './ui/Card'
import { TrendingUp, Users, DollarSign, AlertCircle } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'

const Dashboard = () => {
  const kpiData = [
    { label: 'Active Scans', value: '24', change: '+12%', icon: TrendingUp, color: 'bg-gradient-success' },
    { label: 'Market Opportunities', value: '156', change: '+8%', icon: Users, color: 'bg-gradient-primary' },
    { label: 'Avg. Profit Potential', value: '$97.4K', change: '+23%', icon: DollarSign, color: 'bg-gradient-warning' },
    { label: 'Risk Alerts', value: '3', change: '-2', icon: AlertCircle, color: 'bg-gradient-danger' },
  ]

  const trendData = [
    { month: 'Jan', opportunities: 65, competition: 45 },
    { month: 'Feb', opportunities: 78, competition: 52 },
    { month: 'Mar', opportunities: 92, competition: 48 },
    { month: 'Apr', opportunities: 115, competition: 61 },
    { month: 'May', opportunities: 134, competition: 58 },
    { month: 'Jun', opportunities: 156, competition: 64 },
  ]

  const nicheData = [
    { name: 'Food Trucks', value: 35, color: '#6366f1' },
    { name: 'Pet Services', value: 28, color: '#8b5cf6' },
    { name: 'Home Repair', value: 22, color: '#10b981' },
    { name: 'Fitness', value: 15, color: '#f59e0b' },
  ]

  const recentScans = [
    { location: 'Austin, TX', niche: 'Specialty Coffee', demand: 8.7, competition: 6.2, risk: 'Low' },
    { location: 'Denver, CO', niche: 'Pet Grooming', demand: 9.1, competition: 4.8, risk: 'Medium' },
    { location: 'Portland, OR', niche: 'Organic Bakery', demand: 7.9, competition: 7.1, risk: 'High' },
    { location: 'Nashville, TN', niche: 'Music Lessons', demand: 8.4, competition: 5.6, risk: 'Low' },
  ]

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-semibold text-white mb-4 sm:mb-0">Market Intelligence Dashboard</h1>
        <div className="text-sm text-dark-muted">
          Last updated: {new Date().toLocaleDateString()}
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpiData.map((kpi, index) => {
          const Icon = kpi.icon
          return (
            <Card key={index} className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-dark-muted mb-1">{kpi.label}</p>
                  <p className="text-2xl font-bold text-white">{kpi.value}</p>
                  <p className="text-sm text-accent mt-1">{kpi.change}</p>
                </div>
                <div className={`p-3 rounded-lg ${kpi.color}`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
            </Card>
          )
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Market Trends</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={trendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="month" stroke="#9ca3af" />
              <YAxis stroke="#9ca3af" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1f2937', 
                  border: '1px solid #374151',
                  borderRadius: '8px',
                  color: '#f3f4f6'
                }} 
              />
              <Line type="monotone" dataKey="opportunities" stroke="#10b981" strokeWidth={2} />
              <Line type="monotone" dataKey="competition" stroke="#f59e0b" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        <Card className="p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Top Niches by Opportunity</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={nicheData}
                cx="50%"
                cy="50%"
                outerRadius={100}
                dataKey="value"
                label={({ name, value }) => `${name}: ${value}%`}
              >
                {nicheData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1f2937', 
                  border: '1px solid #374151',
                  borderRadius: '8px',
                  color: '#f3f4f6'
                }} 
              />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Recent Scans Table */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Recent Market Scans</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-dark-border">
                <th className="text-left py-3 px-4 text-sm font-medium text-dark-muted">Location</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-dark-muted">Niche</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-dark-muted">Demand Score</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-dark-muted">Competition</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-dark-muted">Risk Level</th>
              </tr>
            </thead>
            <tbody>
              {recentScans.map((scan, index) => (
                <tr key={index} className="border-b border-dark-border hover:bg-dark-bg transition-colors">
                  <td className="py-3 px-4 text-sm text-white">{scan.location}</td>
                  <td className="py-3 px-4 text-sm text-white">{scan.niche}</td>
                  <td className="py-3 px-4 text-sm">
                    <span className="text-accent font-medium">{scan.demand}</span>
                  </td>
                  <td className="py-3 px-4 text-sm text-white">{scan.competition}</td>
                  <td className="py-3 px-4 text-sm">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      scan.risk === 'Low' ? 'bg-green-900 text-green-300' :
                      scan.risk === 'Medium' ? 'bg-yellow-900 text-yellow-300' :
                      'bg-red-900 text-red-300'
                    }`}>
                      {scan.risk}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}

export default Dashboard