import React, { useState } from 'react'
import Card from './ui/Card'
import Button from './ui/Button'
import InputWithLabel from './ui/InputWithLabel'
import { Search, MapPin, TrendingUp, Users, DollarSign } from 'lucide-react'

const MarketScanner = () => {
  const [location, setLocation] = useState('')
  const [scanning, setScanning] = useState(false)
  const [results, setResults] = useState(null)

  const handleScan = async () => {
    if (!location.trim()) return
    
    setScanning(true)
    
    // Simulate API call
    setTimeout(() => {
      setResults({
        location: location,
        niches: [
          {
            id: 1,
            name: 'Specialty Coffee Roastery',
            demandScore: 8.7,
            competitionScore: 6.2,
            profitPotential: '$125K',
            startupCost: '$45K',
            timeToProfit: '8 months',
            keyFactors: ['Growing demand for artisanal coffee', 'Limited local competition', 'High foot traffic area']
          },
          {
            id: 2,
            name: 'Pet Grooming & Spa',
            demandScore: 9.1,
            competitionScore: 4.8,
            profitPotential: '$98K',
            startupCost: '$32K',
            timeToProfit: '6 months',
            keyFactors: ['Increasing pet ownership', 'Underserved market', 'Recurring revenue model']
          },
          {
            id: 3,
            name: 'Organic Meal Prep Service',
            demandScore: 7.9,
            competitionScore: 7.1,
            profitPotential: '$156K',
            startupCost: '$58K',
            timeToProfit: '12 months',
            keyFactors: ['Health-conscious demographic', 'Moderate competition', 'Subscription potential']
          },
          {
            id: 4,
            name: 'Home Fitness Training',
            demandScore: 8.4,
            competitionScore: 5.6,
            profitPotential: '$89K',
            startupCost: '$15K',
            timeToProfit: '4 months',
            keyFactors: ['Post-pandemic fitness trend', 'Low barrier to entry', 'Flexible scheduling']
          }
        ]
      })
      setScanning(false)
    }, 2000)
  }

  const getScoreColor = (score) => {
    if (score >= 8) return 'text-green-400'
    if (score >= 6) return 'text-yellow-400'
    return 'text-red-400'
  }

  const getScoreBg = (score) => {
    if (score >= 8) return 'bg-green-900'
    if (score >= 6) return 'bg-yellow-900'
    return 'bg-red-900'
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-semibold text-white mb-4 sm:mb-0">Local Market Scanner</h1>
        <div className="text-sm text-dark-muted">
          Discover emerging niche opportunities in your area
        </div>
      </div>

      {/* Search Section */}
      <Card className="p-6">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <InputWithLabel
              label="Enter Location"
              placeholder="City, State or ZIP code"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              icon={MapPin}
            />
          </div>
          <div className="flex items-end">
            <Button
              onClick={handleScan}
              disabled={!location.trim() || scanning}
              className="w-full sm:w-auto"
            >
              {scanning ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Scanning...
                </>
              ) : (
                <>
                  <Search className="w-4 h-4 mr-2" />
                  Scan Market
                </>
              )}
            </Button>
          </div>
        </div>
      </Card>

      {/* Results Section */}
      {results && (
        <div className="space-y-4">
          <Card className="p-6">
            <div className="flex items-center mb-4">
              <MapPin className="w-5 h-5 text-accent mr-2" />
              <h2 className="text-lg font-semibold text-white">Market Analysis for {results.location}</h2>
            </div>
            <p className="text-dark-muted">
              Found {results.niches.length} promising niche opportunities with varying demand levels and competition.
            </p>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {results.niches.map((niche) => (
              <Card key={niche.id} className="p-6 hover:bg-dark-bg transition-colors cursor-pointer">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-lg font-semibold text-white">{niche.name}</h3>
                  <div className="flex space-x-2">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getScoreBg(niche.demandScore)} ${getScoreColor(niche.demandScore)}`}>
                      Demand: {niche.demandScore}
                    </span>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getScoreBg(10 - niche.competitionScore)} ${getScoreColor(10 - niche.competitionScore)}`}>
                      Competition: {niche.competitionScore}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="flex items-center">
                    <DollarSign className="w-4 h-4 text-accent mr-2" />
                    <div>
                      <p className="text-xs text-dark-muted">Profit Potential</p>
                      <p className="text-sm font-medium text-white">{niche.profitPotential}</p>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <TrendingUp className="w-4 h-4 text-accent mr-2" />
                    <div>
                      <p className="text-xs text-dark-muted">Time to Profit</p>
                      <p className="text-sm font-medium text-white">{niche.timeToProfit}</p>
                    </div>
                  </div>
                </div>

                <div className="mb-4">
                  <p className="text-xs text-dark-muted mb-2">Startup Cost</p>
                  <p className="text-lg font-bold text-accent">{niche.startupCost}</p>
                </div>

                <div>
                  <p className="text-xs text-dark-muted mb-2">Key Success Factors</p>
                  <ul className="space-y-1">
                    {niche.keyFactors.map((factor, index) => (
                      <li key={index} className="text-sm text-white flex items-start">
                        <span className="text-accent mr-2">•</span>
                        {factor}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-4 pt-4 border-t border-dark-border">
                  <Button variant="secondary" className="w-full">
                    Generate Playbook
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Help Section */}
      <Card className="p-6 bg-accent bg-opacity-10 border-accent border-opacity-20">
        <h3 className="text-lg font-semibold text-white mb-2">How Market Scanning Works</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-dark-muted">
          <div>
            <div className="flex items-center mb-2">
              <Search className="w-4 h-4 text-accent mr-2" />
              <span className="font-medium text-white">Data Collection</span>
            </div>
            <p>We analyze local business directories, demographic data, and market trends.</p>
          </div>
          <div>
            <div className="flex items-center mb-2">
              <Users className="w-4 h-4 text-accent mr-2" />
              <span className="font-medium text-white">Demand Analysis</span>
            </div>
            <p>Our AI evaluates market demand based on population, income, and consumer behavior.</p>
          </div>
          <div>
            <div className="flex items-center mb-2">
              <TrendingUp className="w-4 h-4 text-accent mr-2" />
              <span className="font-medium text-white">Opportunity Scoring</span>
            </div>
            <p>Each niche is scored on demand level, competition intensity, and profit potential.</p>
          </div>
        </div>
      </Card>
    </div>
  )
}

export default MarketScanner