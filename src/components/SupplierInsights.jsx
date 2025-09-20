import React, { useState } from 'react'
import Card from './ui/Card'
import Button from './ui/Button'
import InputWithLabel from './ui/InputWithLabel'
import { Truck, MapPin, Star, Phone, Globe, Clock } from 'lucide-react'

const SupplierInsights = () => {
  const [selectedNiche, setSelectedNiche] = useState('')
  const [location, setLocation] = useState('')
  const [suppliers, setSuppliers] = useState(null)
  const [loading, setLoading] = useState(false)

  const niches = [
    'Specialty Coffee Roastery',
    'Pet Grooming & Spa',
    'Organic Meal Prep Service',
    'Home Fitness Training',
    'Artisan Bakery',
    'Mobile Car Detailing'
  ]

  const handleSearch = () => {
    if (!selectedNiche || !location) return
    
    setLoading(true)
    
    // Simulate API call
    setTimeout(() => {
      setSuppliers({
        niche: selectedNiche,
        location: location,
        suppliers: [
          {
            id: 1,
            name: 'Premium Coffee Supply Co.',
            category: 'Wholesale Coffee Beans',
            rating: 4.8,
            distance: '2.3 miles',
            address: '1234 Industrial Blvd, Austin, TX',
            phone: '(512) 555-0123',
            website: 'premiumcoffeesupply.com',
            specialties: ['Organic beans', 'Fair trade', 'Custom roasting'],
            minOrder: '$500',
            deliveryTime: '2-3 days',
            paymentTerms: 'Net 30'
          },
          {
            id: 2,
            name: 'Austin Packaging Solutions',
            category: 'Packaging & Materials',
            rating: 4.6,
            distance: '4.1 miles',
            address: '5678 Commerce St, Austin, TX',
            phone: '(512) 555-0456',
            website: 'austinpackaging.com',
            specialties: ['Eco-friendly packaging', 'Custom branding', 'Food-safe materials'],
            minOrder: '$200',
            deliveryTime: '1-2 days',
            paymentTerms: 'Net 15'
          },
          {
            id: 3,
            name: 'Texas Food Equipment Rental',
            category: 'Equipment & Machinery',
            rating: 4.7,
            distance: '6.8 miles',
            address: '9012 Equipment Way, Austin, TX',
            phone: '(512) 555-0789',
            website: 'txfoodequipment.com',
            specialties: ['Commercial equipment', 'Maintenance support', 'Flexible terms'],
            minOrder: '$1,000',
            deliveryTime: '1 week',
            paymentTerms: 'Monthly rental'
          }
        ],
        locations: [
          {
            id: 1,
            type: 'Retail Space',
            address: '456 Main Street, Austin, TX',
            size: '1,200 sq ft',
            rent: '$3,200/month',
            features: ['High foot traffic', 'Corner location', 'Parking available'],
            score: 9.2,
            pros: ['Prime downtown location', 'Near complementary businesses', 'Good visibility'],
            cons: ['Higher rent', 'Limited storage space']
          },
          {
            id: 2,
            type: 'Commercial Kitchen',
            address: '789 Industrial Park Dr, Austin, TX',
            size: '800 sq ft',
            rent: '$1,800/month',
            features: ['Commercial grade kitchen', 'Loading dock', 'Parking'],
            score: 8.7,
            pros: ['Lower rent', 'Purpose-built for food', 'Good for delivery'],
            cons: ['Less visible', 'Further from downtown', 'Requires renovation']
          }
        ]
      })
      setLoading(false)
    }, 1500)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-semibold text-white mb-4 sm:mb-0">Supplier & Location Insights</h1>
        <div className="text-sm text-dark-muted">
          Find reliable suppliers and strategic locations
        </div>
      </div>

      {/* Search Section */}
      <Card className="p-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-white mb-2">Business Niche</label>
            <select
              value={selectedNiche}
              onChange={(e) => setSelectedNiche(e.target.value)}
              className="w-full px-3 py-2 bg-dark-bg border border-dark-border rounded-lg text-white focus:outline-none focus:border-accent"
            >
              <option value="">Select a niche...</option>
              {niches.map((niche) => (
                <option key={niche} value={niche}>{niche}</option>
              ))}
            </select>
          </div>
          <div>
            <InputWithLabel
              label="Location"
              placeholder="City, State or ZIP code"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              icon={MapPin}
            />
          </div>
          <div className="flex items-end">
            <Button
              onClick={handleSearch}
              disabled={!selectedNiche || !location || loading}
              className="w-full"
            >
              {loading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Searching...
                </>
              ) : (
                <>
                  <Truck className="w-4 h-4 mr-2" />
                  Find Suppliers
                </>
              )}
            </Button>
          </div>
        </div>
      </Card>

      {suppliers && (
        <div className="space-y-6">
          {/* Suppliers Section */}
          <Card className="p-6">
            <h2 className="text-xl font-semibold text-white mb-4">Recommended Suppliers</h2>
            <div className="space-y-4">
              {suppliers.suppliers.map((supplier) => (
                <div key={supplier.id} className="p-4 border border-dark-border rounded-lg hover:border-accent transition-colors">
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="text-lg font-medium text-white">{supplier.name}</h3>
                          <p className="text-sm text-dark-muted">{supplier.category}</p>
                        </div>
                        <div className="flex items-center">
                          <Star className="w-4 h-4 text-yellow-400 mr-1" />
                          <span className="text-sm text-white">{supplier.rating}</span>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                        <div className="space-y-2">
                          <div className="flex items-center text-sm">
                            <MapPin className="w-4 h-4 text-accent mr-2" />
                            <span className="text-white">{supplier.distance} • {supplier.address}</span>
                          </div>
                          <div className="flex items-center text-sm">
                            <Phone className="w-4 h-4 text-accent mr-2" />
                            <span className="text-white">{supplier.phone}</span>
                          </div>
                          <div className="flex items-center text-sm">
                            <Globe className="w-4 h-4 text-accent mr-2" />
                            <span className="text-white">{supplier.website}</span>
                          </div>
                        </div>
                        
                        <div className="space-y-2">
                          <div className="flex items-center text-sm">
                            <Clock className="w-4 h-4 text-accent mr-2" />
                            <span className="text-white">Delivery: {supplier.deliveryTime}</span>
                          </div>
                          <div className="text-sm">
                            <span className="text-dark-muted">Min Order: </span>
                            <span className="text-white">{supplier.minOrder}</span>
                          </div>
                          <div className="text-sm">
                            <span className="text-dark-muted">Terms: </span>
                            <span className="text-white">{supplier.paymentTerms}</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="mb-4">
                        <p className="text-sm text-dark-muted mb-2">Specialties:</p>
                        <div className="flex flex-wrap gap-2">
                          {supplier.specialties.map((specialty, index) => (
                            <span key={index} className="px-2 py-1 bg-accent bg-opacity-20 text-accent text-xs rounded-full">
                              {specialty}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex space-x-2 mt-4 lg:mt-0 lg:ml-4">
                      <Button variant="secondary" className="text-sm">Contact</Button>
                      <Button className="text-sm">Get Quote</Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Locations Section */}
          <Card className="p-6">
            <h2 className="text-xl font-semibold text-white mb-4">Strategic Location Options</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {suppliers.locations.map((location) => (
                <div key={location.id} className="p-4 border border-dark-border rounded-lg">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-lg font-medium text-white">{location.type}</h3>
                      <p className="text-sm text-dark-muted">{location.address}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-accent">{location.score}</div>
                      <div className="text-xs text-dark-muted">Location Score</div>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                      <div className="text-sm text-dark-muted">Size</div>
                      <div className="text-white font-medium">{location.size}</div>
                    </div>
                    <div>
                      <div className="text-sm text-dark-muted">Rent</div>
                      <div className="text-white font-medium">{location.rent}</div>
                    </div>
                  </div>
                  
                  <div className="mb-4">
                    <div className="text-sm text-dark-muted mb-2">Features:</div>
                    <div className="flex flex-wrap gap-2">
                      {location.features.map((feature, index) => (
                        <span key={index} className="px-2 py-1 bg-dark-bg text-white text-xs rounded">
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <div className="text-sm text-dark-muted mb-1">Pros:</div>
                      <ul className="text-xs text-green-400 space-y-1">
                        {location.pros.map((pro, index) => (
                          <li key={index}>• {pro}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <div className="text-sm text-dark-muted mb-1">Cons:</div>
                      <ul className="text-xs text-red-400 space-y-1">
                        {location.cons.map((con, index) => (
                          <li key={index}>• {con}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  
                  <Button variant="secondary" className="w-full">
                    Schedule Viewing
                  </Button>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}
    </div>
  )
}

export default SupplierInsights