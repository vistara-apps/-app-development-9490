import React, { useState } from 'react'
import Card from './ui/Card'
import Button from './ui/Button'
import { AlertTriangle, TrendingDown, TrendingUp, Shield, AlertCircle, CheckCircle } from 'lucide-react'

const RiskAssessment = () => {
  const [selectedNiche, setSelectedNiche] = useState(null)

  const niches = [
    {
      id: 1,
      name: 'Specialty Coffee Roastery',
      location: 'Austin, TX',
      overallRisk: 'Medium',
      riskScore: 6.2,
      factors: [
        {
          category: 'Market Risk',
          level: 'Low',
          score: 3.2,
          description: 'Growing demand for specialty coffee with established market',
          details: [
            'Coffee consumption growing 2.3% annually',
            'Specialty coffee segment outperforming market',
            'Strong local coffee culture in Austin'
          ]
        },
        {
          category: 'Competitive Risk',
          level: 'Medium',
          score: 6.8,
          description: 'Moderate competition but room for differentiation',
          details: [
            '12 established coffee roasters in Austin metro',
            'High barriers to entry with equipment costs',
            'Opportunity for local sourcing differentiation'
          ]
        },
        {
          category: 'Economic Risk',
          level: 'Medium',
          score: 5.5,
          description: 'Economic sensitivity to disposable income changes',
          details: [
            'Premium products vulnerable to economic downturns',
            'Austin economy showing strong growth',
            'Diversified local economy reduces risk'
          ]
        },
        {
          category: 'Regulatory Risk',
          level: 'Low',
          score: 2.8,
          description: 'Minimal regulatory hurdles for coffee businesses',
          details: [
            'Standard food service licensing required',
            'No specific regulations on coffee roasting',
            'Established permitting process in Austin'
          ]
        },
        {
          category: 'Operational Risk',
          level: 'High',
          score: 8.1,
          description: 'Complex supply chain and quality control requirements',
          details: [
            'Dependency on coffee bean imports',
            'Quality consistency challenges',
            'Equipment maintenance requirements'
          ]
        }
      ],
      mitigationStrategies: [
        {
          risk: 'Supply Chain Disruption',
          strategy: 'Establish relationships with multiple bean suppliers across different regions',
          priority: 'High',
          cost: '$2,000 setup'
        },
        {
          risk: 'Economic Downturn',
          strategy: 'Develop lower-priced product lines and B2B wholesale channels',
          priority: 'Medium',
          cost: '$5,000 investment'
        },
        {
          risk: 'Equipment Failure',
          strategy: 'Secure maintenance contracts and backup equipment arrangements',
          priority: 'High',
          cost: '$3,000 annually'
        },
        {
          risk: 'Competition',
          strategy: 'Focus on unique local sourcing and community engagement',
          priority: 'Medium',
          cost: '$1,500 marketing'
        }
      ]
    }
  ]

  const getRiskColor = (level) => {
    switch (level.toLowerCase()) {
      case 'low': return 'text-green-400'
      case 'medium': return 'text-yellow-400'
      case 'high': return 'text-red-400'
      default: return 'text-gray-400'
    }
  }

  const getRiskBg = (level) => {
    switch (level.toLowerCase()) {
      case 'low': return 'bg-green-900'
      case 'medium': return 'bg-yellow-900'
      case 'high': return 'bg-red-900'
      default: return 'bg-gray-900'
    }
  }

  const getRiskIcon = (level) => {
    switch (level.toLowerCase()) {
      case 'low': return CheckCircle
      case 'medium': return AlertCircle
      case 'high': return AlertTriangle
      default: return AlertCircle
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-semibold text-white mb-4 sm:mb-0">Risk Assessment Framework</h1>
        <div className="text-sm text-dark-muted">
          Comprehensive risk analysis for business ventures
        </div>
      </div>

      {!selectedNiche ? (
        <>
          {/* Niche Selection */}
          <Card className="p-6">
            <h2 className="text-lg font-semibold text-white mb-4">Select Business for Risk Assessment</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {niches.map((niche) => (
                <div
                  key={niche.id}
                  className="p-4 border border-dark-border rounded-lg hover:border-accent transition-colors cursor-pointer"
                  onClick={() => setSelectedNiche(niche)}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-medium text-white">{niche.name}</h3>
                      <p className="text-sm text-dark-muted">{niche.location}</p>
                    </div>
                    <AlertTriangle className="w-5 h-5 text-accent" />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getRiskBg(niche.overallRisk)} ${getRiskColor(niche.overallRisk)}`}>
                      {niche.overallRisk} Risk
                    </span>
                    <span className="text-sm text-white">Score: {niche.riskScore}/10</span>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Risk Categories Overview */}
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Risk Assessment Categories</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="text-center p-4">
                <TrendingDown className="w-8 h-8 text-accent mx-auto mb-2" />
                <h4 className="font-medium text-white mb-1">Market Risk</h4>
                <p className="text-sm text-dark-muted">Demand volatility and market size analysis</p>
              </div>
              <div className="text-center p-4">
                <TrendingUp className="w-8 h-8 text-accent mx-auto mb-2" />
                <h4 className="font-medium text-white mb-1">Competitive Risk</h4>
                <p className="text-sm text-dark-muted">Competition intensity and market saturation</p>
              </div>
              <div className="text-center p-4">
                <Shield className="w-8 h-8 text-accent mx-auto mb-2" />
                <h4 className="font-medium text-white mb-1">Operational Risk</h4>
                <p className="text-sm text-dark-muted">Supply chain and operational challenges</p>
              </div>
            </div>
          </Card>
        </>
      ) : (
        <div className="space-y-6">
          {/* Risk Overview */}
          <Card className="p-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
              <div>
                <h2 className="text-xl font-bold text-white">{selectedNiche.name}</h2>
                <p className="text-dark-muted">{selectedNiche.location}</p>
              </div>
              <div className="flex items-center space-x-4 mt-4 sm:mt-0">
                <div className="text-center">
                  <div className="text-2xl font-bold text-white">{selectedNiche.riskScore}/10</div>
                  <div className="text-sm text-dark-muted">Risk Score</div>
                </div>
                <span className={`px-4 py-2 rounded-full font-medium ${getRiskBg(selectedNiche.overallRisk)} ${getRiskColor(selectedNiche.overallRisk)}`}>
                  {selectedNiche.overallRisk} Risk
                </span>
              </div>
            </div>
            <div className="flex space-x-2">
              <Button variant="secondary" onClick={() => setSelectedNiche(null)}>
                Back to Selection
              </Button>
              <Button>Download Report</Button>
            </div>
          </Card>

          {/* Risk Factors */}
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-white mb-6">Risk Factor Analysis</h3>
            <div className="space-y-6">
              {selectedNiche.factors.map((factor, index) => {
                const RiskIcon = getRiskIcon(factor.level)
                return (
                  <div key={index} className="border border-dark-border rounded-lg p-4">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center">
                        <RiskIcon className={`w-5 h-5 mr-3 ${getRiskColor(factor.level)}`} />
                        <div>
                          <h4 className="text-lg font-medium text-white">{factor.category}</h4>
                          <p className="text-sm text-dark-muted">{factor.description}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${getRiskBg(factor.level)} ${getRiskColor(factor.level)}`}>
                          {factor.level}
                        </span>
                        <div className="text-sm text-white mt-1">Score: {factor.score}/10</div>
                      </div>
                    </div>
                    <div className="ml-8">
                      <h5 className="text-sm font-medium text-white mb-2">Key Factors:</h5>
                      <ul className="space-y-1">
                        {factor.details.map((detail, detailIndex) => (
                          <li key={detailIndex} className="text-sm text-dark-muted flex items-start">
                            <span className="text-accent mr-2">•</span>
                            {detail}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )
              })}
            </div>
          </Card>

          {/* Mitigation Strategies */}
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-white mb-6">Risk Mitigation Strategies</h3>
            <div className="space-y-4">
              {selectedNiche.mitigationStrategies.map((strategy, index) => (
                <div key={index} className="p-4 bg-dark-bg rounded-lg">
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                    <div className="flex-1">
                      <div className="flex items-center mb-2">
                        <Shield className="w-4 h-4 text-accent mr-2" />
                        <h4 className="font-medium text-white">{strategy.risk}</h4>
                        <span className={`ml-2 px-2 py-1 rounded-full text-xs font-medium ${
                          strategy.priority === 'High' ? 'bg-red-900 text-red-300' :
                          strategy.priority === 'Medium' ? 'bg-yellow-900 text-yellow-300' :
                          'bg-green-900 text-green-300'
                        }`}>
                          {strategy.priority} Priority
                        </span>
                      </div>
                      <p className="text-sm text-dark-muted mb-2">{strategy.strategy}</p>
                      <div className="text-sm text-accent font-medium">{strategy.cost}</div>
                    </div>
                    <div className="mt-3 lg:mt-0 lg:ml-4">
                      <Button variant="secondary" className="text-sm">
                        Implement
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Risk Timeline */}
          <Card className="p-6 bg-accent bg-opacity-10 border-accent border-opacity-20">
            <h3 className="text-lg font-semibold text-white mb-4">Risk Monitoring Recommendations</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div>
                <div className="flex items-center mb-2">
                  <AlertCircle className="w-4 h-4 text-accent mr-2" />
                  <span className="font-medium text-white">Weekly Monitoring</span>
                </div>
                <ul className="text-dark-muted space-y-1">
                  <li>• Supply chain disruptions</li>
                  <li>• Local competition changes</li>
                  <li>• Cash flow variations</li>
                </ul>
              </div>
              <div>
                <div className="flex items-center mb-2">
                  <AlertCircle className="w-4 h-4 text-accent mr-2" />
                  <span className="font-medium text-white">Monthly Review</span>
                </div>
                <ul className="text-dark-muted space-y-1">
                  <li>• Market demand trends</li>
                  <li>• Economic indicators</li>
                  <li>• Regulatory changes</li>
                </ul>
              </div>
              <div>
                <div className="flex items-center mb-2">
                  <AlertCircle className="w-4 h-4 text-accent mr-2" />
                  <span className="font-medium text-white">Quarterly Assessment</span>
                </div>
                <ul className="text-dark-muted space-y-1">
                  <li>• Overall risk score update</li>
                  <li>• Strategy effectiveness</li>
                  <li>• Mitigation plan adjustments</li>
                </ul>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  )
}

export default RiskAssessment