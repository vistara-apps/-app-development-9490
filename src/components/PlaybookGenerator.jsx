import React, { useState } from 'react'
import Card from './ui/Card'
import Button from './ui/Button'
import { BookOpen, Target, Users, DollarSign, Calendar, CheckCircle } from 'lucide-react'

const PlaybookGenerator = () => {
  const [selectedNiche, setSelectedNiche] = useState(null)
  const [playbook, setPlaybook] = useState(null)
  const [generating, setGenerating] = useState(false)

  const availableNiches = [
    { id: 1, name: 'Specialty Coffee Roastery', location: 'Austin, TX' },
    { id: 2, name: 'Pet Grooming & Spa', location: 'Denver, CO' },
    { id: 3, name: 'Organic Meal Prep Service', location: 'Portland, OR' },
    { id: 4, name: 'Home Fitness Training', location: 'Nashville, TN' },
  ]

  const generatePlaybook = async (niche) => {
    setSelectedNiche(niche)
    setGenerating(true)

    // Simulate API call
    setTimeout(() => {
      setPlaybook({
        niche: niche.name,
        location: niche.location,
        phases: [
          {
            id: 1,
            title: 'Market Research & Validation',
            duration: '2-3 weeks',
            tasks: [
              'Conduct local competitor analysis',
              'Survey potential customers in target area',
              'Identify optimal pricing strategy',
              'Validate demand through pre-orders or surveys'
            ]
          },
          {
            id: 2,
            title: 'Business Setup & Legal',
            duration: '1-2 weeks',
            tasks: [
              'Register business entity (LLC recommended)',
              'Obtain necessary licenses and permits',
              'Set up business banking and accounting',
              'Secure business insurance coverage'
            ]
          },
          {
            id: 3,
            title: 'Location & Infrastructure',
            duration: '3-4 weeks',
            tasks: [
              'Secure retail/commercial space',
              'Design and build out space',
              'Install equipment and technology',
              'Set up inventory management system'
            ]
          },
          {
            id: 4,
            title: 'Marketing & Customer Acquisition',
            duration: '4-6 weeks',
            tasks: [
              'Launch social media presence',
              'Implement local SEO strategy',
              'Create referral and loyalty programs',
              'Partner with local businesses for cross-promotion'
            ]
          },
          {
            id: 5,
            title: 'Operations & Growth',
            duration: 'Ongoing',
            tasks: [
              'Hire and train staff as needed',
              'Monitor key performance metrics',
              'Gather customer feedback and iterate',
              'Plan expansion or additional services'
            ]
          }
        ],
        keyMetrics: [
          { metric: 'Customer Acquisition Cost', target: '$25-35', current: 'TBD' },
          { metric: 'Monthly Revenue Goal', target: '$15,000', current: '$0' },
          { metric: 'Customer Retention Rate', target: '80%+', current: 'TBD' },
          { metric: 'Profit Margin', target: '25-30%', current: 'TBD' }
        ],
        investments: [
          { category: 'Equipment', amount: '$18,000', description: 'Coffee roasting equipment, grinders, brewing tools' },
          { category: 'Inventory', amount: '$5,000', description: 'Initial coffee bean inventory, packaging materials' },
          { category: 'Marketing', amount: '$3,000', description: 'Website, social media ads, promotional materials' },
          { category: 'Legal & Setup', amount: '$2,500', description: 'Business registration, permits, insurance' },
          { category: 'Working Capital', amount: '$6,500', description: 'First 3 months operating expenses' }
        ]
      })
      setGenerating(false)
    }, 2000)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-semibold text-white mb-4 sm:mb-0">Go-To-Market Playbooks</h1>
        <div className="text-sm text-dark-muted">
          Step-by-step strategies for market entry
        </div>
      </div>

      {!playbook ? (
        <>
          {/* Niche Selection */}
          <Card className="p-6">
            <h2 className="text-lg font-semibold text-white mb-4">Select a Niche to Generate Playbook</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {availableNiches.map((niche) => (
                <div
                  key={niche.id}
                  className="p-4 border border-dark-border rounded-lg hover:border-accent transition-colors cursor-pointer"
                  onClick={() => generatePlaybook(niche)}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-medium text-white">{niche.name}</h3>
                      <p className="text-sm text-dark-muted">{niche.location}</p>
                    </div>
                    <BookOpen className="w-5 h-5 text-accent" />
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Features Overview */}
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-white mb-4">What's Included in Each Playbook</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="text-center">
                <Target className="w-8 h-8 text-accent mx-auto mb-2" />
                <h4 className="font-medium text-white mb-1">Strategic Plan</h4>
                <p className="text-sm text-dark-muted">Phase-by-phase execution strategy</p>
              </div>
              <div className="text-center">
                <Users className="w-8 h-8 text-accent mx-auto mb-2" />
                <h4 className="font-medium text-white mb-1">Customer Acquisition</h4>
                <p className="text-sm text-dark-muted">Targeted marketing and outreach plans</p>
              </div>
              <div className="text-center">
                <DollarSign className="w-8 h-8 text-accent mx-auto mb-2" />
                <h4 className="font-medium text-white mb-1">Financial Planning</h4>
                <p className="text-sm text-dark-muted">Investment breakdown and projections</p>
              </div>
              <div className="text-center">
                <Calendar className="w-8 h-8 text-accent mx-auto mb-2" />
                <h4 className="font-medium text-white mb-1">Timeline</h4>
                <p className="text-sm text-dark-muted">Realistic milestones and deadlines</p>
              </div>
            </div>
          </Card>
        </>
      ) : generating ? (
        <Card className="p-12 text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-accent mx-auto mb-4"></div>
          <h3 className="text-lg font-semibold text-white mb-2">Generating Custom Playbook</h3>
          <p className="text-dark-muted">Analyzing market data and creating your personalized strategy...</p>
        </Card>
      ) : (
        <div className="space-y-6">
          {/* Playbook Header */}
          <Card className="p-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
              <div>
                <h2 className="text-xl font-bold text-white">{playbook.niche}</h2>
                <p className="text-dark-muted">{playbook.location}</p>
              </div>
              <div className="flex space-x-2 mt-4 sm:mt-0">
                <Button variant="secondary">Download PDF</Button>
                <Button onClick={() => setPlaybook(null)}>Generate New</Button>
              </div>
            </div>
          </Card>

          {/* Execution Phases */}
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-white mb-6">Execution Phases</h3>
            <div className="space-y-6">
              {playbook.phases.map((phase, index) => (
                <div key={phase.id} className="border-l-4 border-accent pl-6 pb-6">
                  <div className="flex items-center mb-4">
                    <div className="bg-accent text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-4">
                      {index + 1}
                    </div>
                    <div>
                      <h4 className="text-lg font-medium text-white">{phase.title}</h4>
                      <p className="text-sm text-dark-muted">{phase.duration}</p>
                    </div>
                  </div>
                  <div className="ml-12">
                    <ul className="space-y-2">
                      {phase.tasks.map((task, taskIndex) => (
                        <li key={taskIndex} className="flex items-start">
                          <CheckCircle className="w-4 h-4 text-accent mr-3 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-white">{task}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Key Metrics & Investment Breakdown */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-white mb-4">Key Performance Metrics</h3>
              <div className="space-y-4">
                {playbook.keyMetrics.map((metric, index) => (
                  <div key={index} className="flex justify-between items-center p-3 bg-dark-bg rounded-lg">
                    <span className="text-sm text-white">{metric.metric}</span>
                    <div className="text-right">
                      <div className="text-sm font-medium text-accent">{metric.target}</div>
                      <div className="text-xs text-dark-muted">Current: {metric.current}</div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="text-lg font-semibold text-white mb-4">Investment Breakdown</h3>
              <div className="space-y-4">
                {playbook.investments.map((investment, index) => (
                  <div key={index} className="border-b border-dark-border pb-3">
                    <div className="flex justify-between items-start mb-1">
                      <span className="text-sm font-medium text-white">{investment.category}</span>
                      <span className="text-sm font-bold text-accent">{investment.amount}</span>
                    </div>
                    <p className="text-xs text-dark-muted">{investment.description}</p>
                  </div>
                ))}
                <div className="pt-3 border-t border-accent">
                  <div className="flex justify-between items-center">
                    <span className="font-semibold text-white">Total Investment</span>
                    <span className="font-bold text-lg text-accent">$35,000</span>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      )}
    </div>
  )
}

export default PlaybookGenerator