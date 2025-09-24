import { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { CheckCircle, DollarSign, Home, Leaf, Zap, Phone, Mail, MapPin } from 'lucide-react'
import './App.css'

// Import images
import geothermalDiagram from './assets/OZfoKICtUl3C.png'
import heatPumpSystem from './assets/kIiSRbLvyWdW.png'
import compactDrillRig from './assets/dwn0VGiGnQov.jpg'
import homeInstallation from './assets/YtvyEOwO6WX9.jpg'
import geothermalHeatingMode from './assets/geothermal-heating-mode.jpg'

function App() {
  const [showAssessment, setShowAssessment] = useState(false)
  const [assessmentStep, setAssessmentStep] = useState(0)
  const [showEducation, setShowEducation] = useState(false)
  const [showCalculator, setShowCalculator] = useState(false)
  const [calculatorStep, setCalculatorStep] = useState(0)
  const [savingsResults, setSavingsResults] = useState(null)
  
  const [assessmentData, setAssessmentData] = useState({
    // Basic Info
    state: '',
    homeType: '',
    homeAge: '',
    squareFootage: '',
    
    // Current Systems
    heatingFuel: '',
    heatingSystem: '',
    coolingSystem: '',
    ductwork: '',
    electricalPanel: '',
    
    // Costs
    annualHeatingCost: '',
    annualElectricityCost: '',
    
    // Contact
    name: '',
    email: '',
    phone: '',
    address: ''
  })

  const [calculatorData, setCalculatorData] = useState({
    // Location
    zipCode: '',
    
    // Home Details
    squareFootage: '',
    homeAge: '',
    ceilingHeight: '',
    insulationQuality: '',
    
    // Current System
    heatingFuel: '',
    heatingEfficiency: '',
    coolingSystem: '',
    
    // Current Costs
    annualHeatingCost: '',
    annualElectricityCost: '',
    
    // Optional Contact
    name: '',
    email: '',
    phone: ''
  })

  const renderHeroSection = () => (
    <section className="relative min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <Badge className="mb-4 bg-green-100 text-green-800 hover:bg-green-200">
              Massachusetts Geothermal Pioneers
            </Badge>
            <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6">
              Transform Your Home with
              <span className="text-green-600 block">Clean Geothermal Heating & Cooling</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Say goodbye to expensive oil, propane, and inefficient air conditioning forever. 
              Our compact European-style drilling rigs and innovative financing make complete 
              geothermal heating and cooling affordable and convenient for every Massachusetts homeowner.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg" 
                onClick={() => setShowCalculator(true)}
                className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 text-lg"
              >
                Calculate Your Savings 💰
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                onClick={() => setShowAssessment(true)}
                className="border-green-600 text-green-600 hover:bg-green-50 px-8 py-4 text-lg"
              >
                Full Home Assessment 🏠
              </Button>
              <Button 
                size="lg" 
                variant="ghost"
                onClick={() => setShowEducation(true)}
                className="text-green-600 hover:bg-green-50 px-8 py-4 text-lg"
              >
                Learn More
              </Button>
            </div>
          </div>
          <div>
            <img 
              src={geothermalDiagram} 
              alt="Geothermal heating and cooling system diagram" 
              className="w-full h-auto rounded-lg shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  )

  const renderBenefitsSection = () => (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Why Choose Geothermal?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Geothermal systems offer unmatched efficiency, reliability, and environmental benefits 
            for Massachusetts homeowners ready to upgrade from fossil fuels.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            {
              icon: DollarSign,
              title: "Now Affordable",
              description: "Up to $15,000 MassSave rebates + 30% federal tax credit + 0% HEAT loans make geothermal accessible to all homeowners."
            },
            {
              icon: Home,
              title: "Minimal Disruption",
              description: "Compact European-style rigs fit in one parking spot. Silent operation, no outdoor units, 25+ year lifespan."
            },
            {
              icon: Leaf,
              title: "Clean Energy",
              description: "Zero emissions at your home. Reduce your carbon footprint by up to 70% compared to fossil fuels."
            },
            {
              icon: Zap,
              title: "Superior Performance",
              description: "Up to 400% efficiency year-round. Consistent comfort regardless of weather conditions."
            }
          ].map((benefit, index) => (
            <Card key={index} className="text-center border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="pt-8">
                <benefit.icon className="h-12 w-12 text-green-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )

  const renderInstallationSection = () => (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Compact, Convenient Installation
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our European-style compact drilling rigs solve the biggest installation challenges. 
            Minimal disruption, maximum efficiency.
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <img 
              src={compactDrillRig} 
              alt="Compact track-mounted geothermal drilling rig" 
              className="w-full h-auto rounded-lg shadow-lg"
            />
          </div>
          <div className="space-y-6">
            <div className="flex items-start space-x-4">
              <CheckCircle className="h-6 w-6 text-green-600 mt-1 flex-shrink-0" />
              <div>
                <h3 className="text-xl font-semibold text-gray-900">One Parking Spot Size</h3>
                <p className="text-gray-600">Our compact track-mounted rigs require minimal space - just one parking spot for setup and operation.</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <CheckCircle className="h-6 w-6 text-green-600 mt-1 flex-shrink-0" />
              <div>
                <h3 className="text-xl font-semibold text-gray-900">Silent Operation</h3>
                <p className="text-gray-600">Whisper-quiet drilling process won't disturb you or your neighbors during installation.</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <CheckCircle className="h-6 w-6 text-green-600 mt-1 flex-shrink-0" />
              <div>
                <h3 className="text-xl font-semibold text-gray-900">No Outdoor Units</h3>
                <p className="text-gray-600">Unlike air source heat pumps, geothermal systems have no noisy outdoor equipment to maintain or replace.</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <CheckCircle className="h-6 w-6 text-green-600 mt-1 flex-shrink-0" />
              <div>
                <h3 className="text-xl font-semibold text-gray-900">25+ Year Lifespan</h3>
                <p className="text-gray-600">Ground loops last 25+ years with minimal maintenance. Indoor units last 15-20 years - much longer than traditional HVAC.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )

  const renderFinancingSection = () => (
    <section className="py-20 bg-green-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
              Multiple Ways to Make It Affordable
            </h2>
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <CheckCircle className="h-6 w-6 text-green-600 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="text-xl font-semibold text-gray-900">$15,000 MassSave Rebate</h3>
                  <p className="text-gray-600">Direct rebate for qualifying geothermal installations.</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <CheckCircle className="h-6 w-6 text-green-600 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="text-xl font-semibold text-gray-900">30% Federal Tax Credit</h3>
                  <p className="text-gray-600">Additional savings through the Inflation Reduction Act.</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <CheckCircle className="h-6 w-6 text-green-600 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="text-xl font-semibold text-gray-900">0% Interest HEAT Loan</h3>
                  <p className="text-gray-600">7-year financing option with no interest charges.</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <CheckCircle className="h-6 w-6 text-green-600 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="text-xl font-semibold text-gray-900">Geo-as-a-Service (GAAS)</h3>
                  <p className="text-gray-600">Zero upfront cost. We install, maintain, and guarantee your system for 20 years. You just pay a monthly service fee.</p>
                </div>
              </div>
            </div>
          </div>
          <div>
            <img 
              src={heatPumpSystem} 
              alt="Ground source heat pump system" 
              className="w-full h-auto rounded-lg shadow-lg"
            />
          </div>
        </div>
      </div>
    </section>
  )

  const renderCredentialsSection = () => (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Our Story
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Get to Know the Massachusetts Geothermal Pioneers
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <img 
              src={homeInstallation} 
              alt="Professional geothermal installation" 
              className="w-full h-auto rounded-lg shadow-lg"
            />
          </div>
          <div className="space-y-6">
            <p className="text-gray-600 leading-relaxed">
              At GeoPioneer, our leadership and execution teams bring together decades of combined 
              expertise in drilling, engineering, and sustainable energy solutions. Our Managing 
              Director has over 15 years of international drilling experience, holds a Master's 
              degree in Reservoir Engineering, and is a certified designer for ground source heat pumps.
            </p>
            <p className="text-gray-600 leading-relaxed">
              We hold drilling licenses in Massachusetts, Rhode Island, Maine, Connecticut, New York, 
              and through the National Ground Water Association (NGWA), our drilling operations are 
              performed at the highest professional standards.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Leading the operation side of our business is an executive with an MBA from MIT, 
              ensuring that our projects are strategically planned and effectively managed from 
              start to finish. We partner with top-notch drilling teams that use high-tech rigs, 
              capable of operating in small footprints, backed by a proven track record of 
              successfully drilling over one million feet worldwide.
            </p>
          </div>
        </div>
      </div>
    </section>
  )

  const renderFooter = () => (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-2xl font-bold text-green-400 mb-4">GeoPioneer</h3>
            <p className="text-gray-300 mb-4">
              Massachusetts Geothermal Pioneers - Transforming homes with clean, 
              affordable ground source energy.
            </p>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-green-400" />
                <span className="text-gray-300">Coming Soon</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-green-400" />
                <span className="text-gray-300">info@geo-pioneer.com</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4 text-green-400" />
                <span className="text-gray-300">Massachusetts, USA</span>
              </div>
            </div>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-gray-300">
              <li>Ground Source Heat Pumps</li>
              <li>Geothermal System Design</li>
              <li>Professional Installation</li>
              <li>Geo-as-a-Service (GAAS)</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400">
            © 2025 GeoPioneer. All rights reserved. | Massachusetts Geothermal Pioneers
          </p>
        </div>
      </div>
    </footer>
  )

  // Savings Calculation Engine
  const calculateGeothermalSavings = (data) => {
    // Massachusetts utility rates (average including delivery)
    const electricityRate = 0.35 // $/kWh (includes delivery charges)
    const gasRate = 1.50 // $/therm
    const oilRate = 3.44 // $/gallon (current market)
    const propaneRate = 3.50 // $/gallon (current market)
    
    // Conversion factors
    const kWhPerTherm = 29.3
    const kWhPerGallonOil = 40.7
    const kWhPerGallonPropane = 27.0
    
    // Geothermal efficiency (COP) - Accurate performance specs
    const heatingCOP = 4.5  // Winter heating COP 4+ (using 4.5 average)
    const coolingEER = 25   // Summer cooling EER 6+ COP equivalent (25+ EER)
    
    // Parse input data
    const sqft = parseInt(data.squareFootage) || 2000
    const annualHeatingCost = parseFloat(data.annualHeatingCost) || 0
    const annualElectricityCost = parseFloat(data.annualElectricityCost) || 0
    
    // Calculate cooling portion (subtract $90/month base load)
    const baseElectricLoad = 90 * 12 // $90/month * 12 months = $1,080/year
    const hvacElectricCost = Math.max(0, annualElectricityCost - baseElectricLoad)
    const coolingPortion = hvacElectricCost * 0.6 // 60% of HVAC electric is cooling (fan + condenser)
    
    // Calculate current energy usage in kWh equivalent
    let currentHeatingkWh = 0
    switch(data.heatingFuel) {
      case 'Natural Gas':
        currentHeatingkWh = (annualHeatingCost / gasRate) * kWhPerTherm
        break
      case 'Heating Oil':
        currentHeatingkWh = (annualHeatingCost / oilRate) * kWhPerGallonOil
        break
      case 'Propane':
        currentHeatingkWh = (annualHeatingCost / propaneRate) * kWhPerGallonPropane
        break
      case 'Electric':
        currentHeatingkWh = annualHeatingCost / electricityRate
        break
      default:
        currentHeatingkWh = annualHeatingCost / gasRate * kWhPerTherm
    }
    
    // Calculate geothermal energy usage with proper efficiency comparisons
    const geothermalHeatingkWh = currentHeatingkWh / heatingCOP
    
    // Cooling efficiency: Current AC ~13 SEER vs Geothermal 26+ EER (double efficiency)
    const currentACEfficiency = 13 // SEER of typical existing AC
    const geothermalCoolingEfficiency = 26 // EER of geothermal system
    const coolingEfficiencyRatio = geothermalCoolingEfficiency / currentACEfficiency // ~2x more efficient
    const geothermalCoolingkWh = (coolingPortion / electricityRate) / coolingEfficiencyRatio
    
    // Apply VRF and zoning efficiency improvements (additional 15% savings)
    const vrfZoningEfficiency = 0.85 // 15% additional savings from VRF fans and proper zoning
    const geothermalHeatingCostOptimized = (geothermalHeatingkWh * electricityRate) * vrfZoningEfficiency
    const geothermalCoolingCostOptimized = (geothermalCoolingkWh * electricityRate) * vrfZoningEfficiency
    
    // Total geothermal cost (should achieve ~70% total energy savings)
    const totalGeothermalCost = geothermalHeatingCostOptimized + geothermalCoolingCostOptimized + baseElectricLoad
    
    // Calculate savings
    const currentTotalCost = annualHeatingCost + coolingPortion + baseElectricLoad // Include base load in current costs
    const annualSavings = currentTotalCost - totalGeothermalCost
    const monthlySavings = annualSavings / 12
    
    // System sizing (rough estimate)
    const systemSize = Math.ceil(sqft / 400) // tons
    const systemCost = systemSize * 8500 // $8,500 per ton average
    
    // Incentives
    const massSaveRebate = 15000 // Flat $15,000 MassSave rebate for GSHP systems
    const federalTaxCredit = systemCost * 0.30
    const netSystemCost = systemCost - massSaveRebate - federalTaxCredit
    
    // Payback period
    const paybackYears = netSystemCost / annualSavings
    
    // Environmental impact
    const co2Reduction = annualSavings * 0.85 // lbs CO2 per dollar saved (rough estimate)
    
    return {
      annualSavings: Math.round(annualSavings),
      monthlySavings: Math.round(monthlySavings),
      systemSize,
      systemCost,
      massSaveRebate,
      federalTaxCredit,
      netSystemCost: Math.round(netSystemCost),
      paybackYears: Math.round(paybackYears * 10) / 10,
      co2Reduction: Math.round(co2Reduction),
      currentTotalCost: Math.round(currentTotalCost),
      geothermalTotalCost: Math.round(totalGeothermalCost),
      savingsPercentage: Math.round((annualSavings / currentTotalCost) * 100)
    }
  }

  const renderCalculatorModal = () => {
    if (!showCalculator) return null

    const handleCalculatorSubmit = () => {
      const results = calculateGeothermalSavings(calculatorData)
      setSavingsResults(results)
      setShowCalculator(false)
      // Show results in a new modal or section
      setTimeout(() => {
        const resultsElement = document.getElementById('savings-results')
        if (resultsElement) {
          resultsElement.scrollIntoView({ behavior: 'smooth' })
        }
      }, 100)
    }

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
          <div className="p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Geothermal Savings Calculator</h2>
              <button 
                onClick={() => setShowCalculator(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                ✕
              </button>
            </div>

            {calculatorStep === 0 && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold mb-4">Your Home Details</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      ZIP Code
                    </label>
                    <input
                      type="text"
                      value={calculatorData.zipCode}
                      onChange={(e) => setCalculatorData({...calculatorData, zipCode: e.target.value})}
                      className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      placeholder="01234"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Square Footage
                    </label>
                    <input
                      type="number"
                      value={calculatorData.squareFootage}
                      onChange={(e) => setCalculatorData({...calculatorData, squareFootage: e.target.value})}
                      className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      placeholder="2000"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Home Age
                    </label>
                    <select
                      value={calculatorData.homeAge}
                      onChange={(e) => setCalculatorData({...calculatorData, homeAge: e.target.value})}
                      className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    >
                      <option value="">Select age</option>
                      <option value="Less than 10 years">Less than 10 years</option>
                      <option value="10-20 years">10-20 years</option>
                      <option value="20-30 years">20-30 years</option>
                      <option value="30-50 years">30-50 years</option>
                      <option value="Over 50 years">Over 50 years</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Insulation Quality
                    </label>
                    <select
                      value={calculatorData.insulationQuality}
                      onChange={(e) => setCalculatorData({...calculatorData, insulationQuality: e.target.value})}
                      className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    >
                      <option value="">Select quality</option>
                      <option value="Excellent">Excellent (Recent upgrades)</option>
                      <option value="Good">Good (Some insulation)</option>
                      <option value="Fair">Fair (Basic insulation)</option>
                      <option value="Poor">Poor (Little/no insulation)</option>
                    </select>
                  </div>
                </div>

                <div className="flex justify-end mt-6">
                  <Button 
                    onClick={() => setCalculatorStep(1)}
                    className="bg-green-600 hover:bg-green-700 text-white px-6 py-2"
                    disabled={!calculatorData.zipCode || !calculatorData.squareFootage}
                  >
                    Next: Current System
                  </Button>
                </div>
              </div>
            )}

            {calculatorStep === 1 && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold mb-4">Current Heating & Cooling</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Primary Heating Fuel
                    </label>
                    <select
                      value={calculatorData.heatingFuel}
                      onChange={(e) => setCalculatorData({...calculatorData, heatingFuel: e.target.value})}
                      className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    >
                      <option value="">Select fuel type</option>
                      <option value="Heating Oil">Heating Oil</option>
                      <option value="Natural Gas">Natural Gas</option>
                      <option value="Propane">Propane</option>
                      <option value="Electric">Electric Heat</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Cooling System
                    </label>
                    <select
                      value={calculatorData.coolingSystem}
                      onChange={(e) => setCalculatorData({...calculatorData, coolingSystem: e.target.value})}
                      className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    >
                      <option value="">Select cooling system</option>
                      <option value="Central Air">Central Air Conditioning</option>
                      <option value="Window Units">Window/Wall Units</option>
                      <option value="Mini-Split">Mini-Split System</option>
                      <option value="None">No Air Conditioning</option>
                    </select>
                  </div>
                </div>

                <div className="flex justify-between mt-6">
                  <Button 
                    onClick={() => setCalculatorStep(0)}
                    variant="outline"
                    className="px-6 py-2"
                  >
                    Back
                  </Button>
                  <Button 
                    onClick={() => setCalculatorStep(2)}
                    className="bg-green-600 hover:bg-green-700 text-white px-6 py-2"
                    disabled={!calculatorData.heatingFuel}
                  >
                    Next: Energy Costs
                  </Button>
                </div>
              </div>
            )}

            {calculatorStep === 2 && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold mb-4">Annual Energy Costs</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Annual Heating Cost
                    </label>
                    <select
                      value={calculatorData.annualHeatingCost}
                      onChange={(e) => setCalculatorData({...calculatorData, annualHeatingCost: e.target.value})}
                      className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    >
                      <option value="">Select range</option>
                      <option value="1500">$1,000 - $2,000</option>
                      <option value="2500">$2,000 - $3,000</option>
                      <option value="3500">$3,000 - $4,000</option>
                      <option value="4500">$4,000 - $5,000</option>
                      <option value="6000">$5,000 - $7,000</option>
                      <option value="8000">$7,000+</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Annual Electricity Cost
                    </label>
                    <select
                      value={calculatorData.annualElectricityCost}
                      onChange={(e) => setCalculatorData({...calculatorData, annualElectricityCost: e.target.value})}
                      className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    >
                      <option value="">Select range</option>
                      <option value="1200">$800 - $1,600</option>
                      <option value="2000">$1,600 - $2,400</option>
                      <option value="2800">$2,400 - $3,200</option>
                      <option value="3600">$3,200 - $4,000</option>
                      <option value="4500">$4,000+</option>
                    </select>
                  </div>
                </div>

                <div className="bg-blue-50 p-4 rounded-lg mt-4">
                  <p className="text-sm text-blue-800">
                    💡 <strong>Tip:</strong> Check your utility bills from the past 12 months for accurate costs. 
                    Include delivery charges and fees in your totals.
                  </p>
                </div>

                <div className="flex justify-between mt-6">
                  <Button 
                    onClick={() => setCalculatorStep(1)}
                    variant="outline"
                    className="px-6 py-2"
                  >
                    Back
                  </Button>
                  <Button 
                    onClick={handleCalculatorSubmit}
                    className="bg-green-600 hover:bg-green-700 text-white px-6 py-2"
                    disabled={!calculatorData.annualHeatingCost || !calculatorData.annualElectricityCost}
                  >
                    Calculate My Savings 🎯
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    )
  }

  const renderEducationModal = () => {
    if (!showEducation) return null

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
        <div className="bg-white rounded-lg max-w-6xl w-full max-h-[90vh] overflow-y-auto">
          <div className="p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-3xl font-bold text-gray-900">Geothermal Heating & Cooling 101</h2>
              <Button 
                variant="ghost" 
                onClick={() => setShowEducation(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                ✕
              </Button>
            </div>

            <div className="space-y-8">
              {/* Superior Efficiency Section */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Zap className="h-6 w-6 text-green-600" />
                    <span>Superior Efficiency</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-center">
                    <div>
                      <p className="text-gray-600 mb-4">
                        Geothermal heat pumps (ground-source heat pumps - GSHP) are among the most efficient 
                        home heating and cooling technologies available. These systems achieve high coefficients 
                        of performance (COP) of <strong>4+ in winter and 6+ in summer</strong>, meaning they deliver 
                        <strong>400%+ heating efficiency and 600%+ cooling efficiency</strong> compared to the electricity they consume.
                      </p>
                      <p className="text-gray-600 mb-4">
                        In summer cooling mode, geothermal units achieve Energy Efficiency Ratios (EER) of 
                        <strong>26+</strong>, making them <strong>double the efficiency</strong> of 
                        typical 13 SEER air conditioning systems.
                      </p>
                      <div className="bg-green-50 p-4 rounded-lg">
                        <h4 className="font-semibold text-green-800 mb-2">Key Efficiency Numbers:</h4>
                        <ul className="text-green-700 space-y-1">
                          <li>• Winter Heating COP: 4+ (400%+ efficiency)</li>
                          <li>• Summer Cooling: 26 EER vs 13 SEER AC (2x efficiency)</li>
                          <li>• VRF fans + proper zoning: Additional 15% savings</li>
                          <li>• Total energy reduction: Up to 70% vs furnace/AC systems</li>
                        </ul>
                      </div>
                    </div>
                    <div>
                      <img 
                        src={geothermalHeatingMode} 
                        alt="Ground Source Heat Pump Heating Mode Diagram" 
                        className="w-full h-auto rounded-lg shadow-lg"
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Real-World Benefits Section */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Home className="h-6 w-6 text-green-600" />
                    <span>Real-World Benefits</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div className="flex items-start space-x-3">
                        <CheckCircle className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                        <div>
                          <h4 className="font-semibold text-gray-900">Year-Round Comfort</h4>
                          <p className="text-gray-600">Utilizes stable earth temperature (~50°F) as heat source in winter and heat sink in summer</p>
                        </div>
                      </div>
                      <div className="flex items-start space-x-3">
                        <CheckCircle className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                        <div>
                          <h4 className="font-semibold text-gray-900">No Combustion Risks</h4>
                          <p className="text-gray-600">Eliminates carbon monoxide risk and fuel storage concerns</p>
                        </div>
                      </div>
                      <div className="flex items-start space-x-3">
                        <CheckCircle className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                        <div>
                          <h4 className="font-semibold text-gray-900">Superior Comfort</h4>
                          <p className="text-gray-600">More even temperatures and humidity control with longer, steadier cycles</p>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div className="flex items-start space-x-3">
                        <CheckCircle className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                        <div>
                          <h4 className="font-semibold text-gray-900">Incredible Longevity</h4>
                          <p className="text-gray-600">25+ years for indoor components, 50+ years for ground loop</p>
                        </div>
                      </div>
                      <div className="flex items-start space-x-3">
                        <CheckCircle className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                        <div>
                          <h4 className="font-semibold text-gray-900">Hot Water Bonus</h4>
                          <p className="text-gray-600">Many models can pre-heat domestic hot water for additional savings</p>
                        </div>
                      </div>
                      <div className="flex items-start space-x-3">
                        <CheckCircle className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                        <div>
                          <h4 className="font-semibold text-gray-900">Proven Technology</h4>
                          <p className="text-gray-600">Norway: 2/3 of households use heat pumps. Sweden: 500,000+ systems installed</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Myths Debunked Section */}
              <Card>
                <CardHeader>
                  <CardTitle>Common Myths Debunked</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="border-l-4 border-red-500 pl-4">
                    <h4 className="font-semibold text-gray-900 mb-2">❌ "I don't have enough yard for geothermal"</h4>
                    <p className="text-gray-600">
                      <strong>✅ FACT:</strong> Modern mini boring rigs can fit in small spaces and drill up to 800 feet deep. 
                      Systems can even be installed on driveways with minimal disturbance.
                    </p>
                  </div>
                  <div className="border-l-4 border-red-500 pl-4">
                    <h4 className="font-semibold text-gray-900 mb-2">❌ "Geothermal is too expensive"</h4>
                    <p className="text-gray-600">
                      <strong>✅ FACT:</strong> With MassSave rebates ($15K), 30% federal tax credits, and GAAS options, 
                      many homeowners achieve cash-flow positive installations from day one. A $70K-$145K system 
                      can cost as little as $35K-$85K after incentives, or $0 with purchase agreements.
                    </p>
                  </div>
                  <div className="border-l-4 border-red-500 pl-4">
                    <h4 className="font-semibold text-gray-900 mb-2">❌ "It's new and unproven technology"</h4>
                    <p className="text-gray-600">
                      <strong>✅ FACT:</strong> Geothermal has been used for decades. In cold-climate Scandinavia, 
                      it's the norm - Norway has 2/3 of households using heat pumps, Sweden has 500,000+ systems. 
                      The ground stays ~50°F year-round, providing reliable heating even in harsh winters.
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Financial Incentives Section */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <DollarSign className="h-6 w-6 text-green-600" />
                    <span>Available Financial Incentives</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <h4 className="font-semibold text-blue-800 mb-2">MassSave Rebates</h4>
                      <p className="text-blue-700">Up to $15,000 in direct funding for qualifying geothermal installations</p>
                    </div>
                    <div className="bg-green-50 p-4 rounded-lg">
                      <h4 className="font-semibold text-green-800 mb-2">Federal Tax Credits</h4>
                      <p className="text-green-700">30% tax credit under the Inflation Reduction Act</p>
                    </div>
                    <div className="bg-purple-50 p-4 rounded-lg">
                      <h4 className="font-semibold text-purple-800 mb-2">GAAS Options</h4>
                      <p className="text-purple-700">$0 upfront cost with Geo-as-a-Service agreements</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="text-center">
                <Button 
                  onClick={() => {
                    setShowEducation(false)
                    setShowAssessment(true)
                  }}
                  className="bg-green-600 hover:bg-green-700 text-white px-8 py-3"
                >
                  Get Your Free Assessment
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  const renderAssessmentModal = () => {
    if (!showAssessment) return null

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
        <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
          <div className="p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Free Geothermal Assessment</h2>
              <Button 
                variant="ghost" 
                onClick={() => setShowAssessment(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                ✕
              </Button>
            </div>

            {assessmentStep === 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Home Information</CardTitle>
                  <CardDescription>
                    Tell us about your home to determine geothermal feasibility
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        State
                      </label>
                      <select
                        value={assessmentData.state}
                        onChange={(e) => setAssessmentData({...assessmentData, state: e.target.value})}
                        className="w-full p-2 border border-gray-300 rounded-md"
                      >
                        <option value="">Select State</option>
                        <option value="MA">Massachusetts</option>
                        <option value="RI">Rhode Island</option>
                        <option value="CT">Connecticut</option>
                        <option value="ME">Maine</option>
                        <option value="NY">New York</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Home Type
                      </label>
                      <select
                        value={assessmentData.homeType}
                        onChange={(e) => setAssessmentData({...assessmentData, homeType: e.target.value})}
                        className="w-full p-2 border border-gray-300 rounded-md"
                      >
                        <option value="">Select Type</option>
                        <option value="Single Family">Single Family</option>
                        <option value="Townhouse">Townhouse</option>
                        <option value="Condo">Condo</option>
                        <option value="Multi-Family">Multi-Family</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Home Age
                      </label>
                      <select
                        value={assessmentData.homeAge}
                        onChange={(e) => setAssessmentData({...assessmentData, homeAge: e.target.value})}
                        className="w-full p-2 border border-gray-300 rounded-md"
                      >
                        <option value="">Select Age</option>
                        <option value="Less than 10 years">Less than 10 years</option>
                        <option value="10-20 years">10-20 years</option>
                        <option value="20-30 years">20-30 years</option>
                        <option value="30-50 years">30-50 years</option>
                        <option value="Over 50 years">Over 50 years</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Square Footage
                      </label>
                      <select
                        value={assessmentData.squareFootage}
                        onChange={(e) => setAssessmentData({...assessmentData, squareFootage: e.target.value})}
                        className="w-full p-2 border border-gray-300 rounded-md"
                      >
                        <option value="">Select Size</option>
                        <option value="Under 1,500">Under 1,500 sq ft</option>
                        <option value="1,500-2,000">1,500-2,000 sq ft</option>
                        <option value="2,000-2,500">2,000-2,500 sq ft</option>
                        <option value="2,500-3,000">2,500-3,000 sq ft</option>
                        <option value="Over 3,000">Over 3,000 sq ft</option>
                      </select>
                    </div>
                  </div>

                  <Button 
                    onClick={() => setAssessmentStep(1)}
                    disabled={!assessmentData.state || !assessmentData.homeType || !assessmentData.homeAge || !assessmentData.squareFootage}
                    className="w-full"
                  >
                    Continue to Current Systems
                  </Button>
                </CardContent>
              </Card>
            )}

            {assessmentStep === 1 && (
              <Card>
                <CardHeader>
                  <CardTitle>Current Systems</CardTitle>
                  <CardDescription>
                    Information about your existing heating, cooling, and electrical systems
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Current Heating Fuel
                      </label>
                      <select
                        value={assessmentData.heatingFuel}
                        onChange={(e) => setAssessmentData({...assessmentData, heatingFuel: e.target.value})}
                        className="w-full p-2 border border-gray-300 rounded-md"
                      >
                        <option value="">Select Fuel</option>
                        <option value="Oil">Heating Oil</option>
                        <option value="Propane">Propane</option>
                        <option value="Natural Gas">Natural Gas</option>
                        <option value="Electric">Electric</option>
                        <option value="Wood">Wood</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Heating System Type
                      </label>
                      <select
                        value={assessmentData.heatingSystem}
                        onChange={(e) => setAssessmentData({...assessmentData, heatingSystem: e.target.value})}
                        className="w-full p-2 border border-gray-300 rounded-md"
                      >
                        <option value="">Select System</option>
                        <option value="Boiler">Boiler (Hot Water/Steam)</option>
                        <option value="Furnace">Furnace (Forced Air)</option>
                        <option value="Heat Pump">Heat Pump</option>
                        <option value="Baseboard">Electric Baseboard</option>
                        <option value="Radiant">Radiant Floor</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Central Air Conditioning
                      </label>
                      <select
                        value={assessmentData.coolingSystem}
                        onChange={(e) => setAssessmentData({...assessmentData, coolingSystem: e.target.value})}
                        className="w-full p-2 border border-gray-300 rounded-md"
                      >
                        <option value="">Select Option</option>
                        <option value="Yes - Central AC">Yes - Central AC</option>
                        <option value="Window Units">Window Units Only</option>
                        <option value="Mini-Splits">Mini-Split Systems</option>
                        <option value="None">No Air Conditioning</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Existing Ductwork
                      </label>
                      <select
                        value={assessmentData.ductwork}
                        onChange={(e) => setAssessmentData({...assessmentData, ductwork: e.target.value})}
                        className="w-full p-2 border border-gray-300 rounded-md"
                      >
                        <option value="">Select Option</option>
                        <option value="Yes - Good Condition">Yes - Good Condition</option>
                        <option value="Yes - Needs Work">Yes - Needs Work</option>
                        <option value="Partial">Partial Ductwork</option>
                        <option value="None">No Ductwork</option>
                      </select>
                    </div>

                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Electrical Panel
                      </label>
                      <select
                        value={assessmentData.electricalPanel}
                        onChange={(e) => setAssessmentData({...assessmentData, electricalPanel: e.target.value})}
                        className="w-full p-2 border border-gray-300 rounded-md"
                      >
                        <option value="">Select Panel Type</option>
                        <option value="200 Amp">200 Amp Panel</option>
                        <option value="150 Amp">150 Amp Panel</option>
                        <option value="100 Amp">100 Amp Panel</option>
                        <option value="Less than 100 Amp">Less than 100 Amp</option>
                        <option value="Unknown">Don't Know</option>
                      </select>
                    </div>
                  </div>

                  <Button 
                    onClick={() => setAssessmentStep(2)}
                    disabled={!assessmentData.heatingFuel || !assessmentData.heatingSystem || !assessmentData.coolingSystem || !assessmentData.ductwork || !assessmentData.electricalPanel}
                    className="w-full"
                  >
                    Continue to Energy Costs
                  </Button>
                </CardContent>
              </Card>
            )}

            {assessmentStep === 2 && (
              <Card>
                <CardHeader>
                  <CardTitle>Annual Energy Costs</CardTitle>
                  <CardDescription>
                    Help us calculate your potential savings with geothermal
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Annual Heating/Fuel Cost
                      </label>
                      <select
                        value={assessmentData.annualHeatingCost}
                        onChange={(e) => setAssessmentData({...assessmentData, annualHeatingCost: e.target.value})}
                        className="w-full p-2 border border-gray-300 rounded-md"
                      >
                        <option value="">Select Range</option>
                        <option value="Under $1,000">Under $1,000</option>
                        <option value="$1,000-$2,000">$1,000-$2,000</option>
                        <option value="$2,000-$3,000">$2,000-$3,000</option>
                        <option value="$3,000-$4,000">$3,000-$4,000</option>
                        <option value="$4,000-$5,000">$4,000-$5,000</option>
                        <option value="Over $5,000">Over $5,000</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Annual Electricity Cost
                      </label>
                      <select
                        value={assessmentData.annualElectricityCost}
                        onChange={(e) => setAssessmentData({...assessmentData, annualElectricityCost: e.target.value})}
                        className="w-full p-2 border border-gray-300 rounded-md"
                      >
                        <option value="">Select Range</option>
                        <option value="Under $1,000">Under $1,000</option>
                        <option value="$1,000-$1,500">$1,000-$1,500</option>
                        <option value="$1,500-$2,000">$1,500-$2,000</option>
                        <option value="$2,000-$2,500">$2,000-$2,500</option>
                        <option value="$2,500-$3,000">$2,500-$3,000</option>
                        <option value="Over $3,000">Over $3,000</option>
                      </select>
                    </div>
                  </div>

                  <Button 
                    onClick={() => setAssessmentStep(3)}
                    disabled={!assessmentData.annualHeatingCost || !assessmentData.annualElectricityCost}
                    className="w-full"
                  >
                    Continue to Contact Information
                  </Button>
                </CardContent>
              </Card>
            )}

            {assessmentStep === 3 && (
              <Card>
                <CardHeader>
                  <CardTitle>Contact Information</CardTitle>
                  <CardDescription>
                    We'll use this information to provide your personalized geothermal assessment
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        value={assessmentData.name}
                        onChange={(e) => setAssessmentData({...assessmentData, name: e.target.value})}
                        className="w-full p-2 border border-gray-300 rounded-md"
                        placeholder="Your full name"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        value={assessmentData.email}
                        onChange={(e) => setAssessmentData({...assessmentData, email: e.target.value})}
                        className="w-full p-2 border border-gray-300 rounded-md"
                        placeholder="your@email.com"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        value={assessmentData.phone}
                        onChange={(e) => setAssessmentData({...assessmentData, phone: e.target.value})}
                        className="w-full p-2 border border-gray-300 rounded-md"
                        placeholder="(555) 123-4567"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        City, State
                      </label>
                      <input
                        type="text"
                        value={assessmentData.address}
                        onChange={(e) => setAssessmentData({...assessmentData, address: e.target.value})}
                        className="w-full p-2 border border-gray-300 rounded-md"
                        placeholder="Boston, MA"
                      />
                    </div>
                  </div>

                  <Button 
                    onClick={() => setAssessmentStep(4)}
                    disabled={!assessmentData.name || !assessmentData.email || !assessmentData.phone}
                    className="w-full"
                  >
                    Submit Assessment Request
                  </Button>
                </CardContent>
              </Card>
            )}

            {assessmentStep === 4 && (
              <Card>
                <CardHeader>
                  <CardTitle>Assessment Submitted!</CardTitle>
                  <CardDescription>
                    Thank you for your interest in geothermal energy
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-gray-600">
                    We've received your home assessment request. Our team will review your information 
                    and contact you within 24 hours to discuss your geothermal options and potential savings.
                  </p>
                  <div className="bg-green-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-green-800 mb-2">What's Next?</h4>
                    <ul className="text-green-700 space-y-1">
                      <li>• Personalized savings calculation</li>
                      <li>• System sizing recommendations</li>
                      <li>• Financing options review</li>
                      <li>• Site visit scheduling (if interested)</li>
                    </ul>
                  </div>
                  <Button onClick={() => setShowAssessment(false)} className="w-full">
                    Close
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    )
  }

  const renderSavingsResults = () => {
    if (!savingsResults) return null

    return (
      <section id="savings-results" className="py-20 bg-gradient-to-br from-green-50 to-blue-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Your Geothermal Savings Report 🎉
            </h2>
            <p className="text-xl text-gray-600">
              Here's how much you could save with GeoPioneer geothermal heating & cooling
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-xl p-8">
            {/* Main Savings Display */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="text-center p-6 bg-green-50 rounded-lg">
                <div className="text-3xl font-bold text-green-600 mb-2">
                  ${savingsResults.annualSavings.toLocaleString()}
                </div>
                <div className="text-sm text-gray-600">Annual Savings</div>
              </div>
              
              <div className="text-center p-6 bg-blue-50 rounded-lg">
                <div className="text-3xl font-bold text-blue-600 mb-2">
                  ${savingsResults.monthlySavings.toLocaleString()}
                </div>
                <div className="text-sm text-gray-600">Monthly Savings</div>
              </div>
              
              <div className="text-center p-6 bg-purple-50 rounded-lg">
                <div className="text-3xl font-bold text-purple-600 mb-2">
                  {savingsResults.savingsPercentage}%
                </div>
                <div className="text-sm text-gray-600">Energy Cost Reduction</div>
              </div>
            </div>

            {/* Cost Comparison */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="p-6 border rounded-lg">
                <h3 className="text-lg font-semibold mb-4 text-red-600">Current Annual Cost</h3>
                <div className="text-2xl font-bold text-gray-900">
                  ${savingsResults.currentTotalCost.toLocaleString()}
                </div>
                <div className="text-sm text-gray-600 mt-2">
                  Heating + Cooling with fossil fuels
                </div>
              </div>
              
              <div className="p-6 border rounded-lg bg-green-50">
                <h3 className="text-lg font-semibold mb-4 text-green-600">Geothermal Annual Cost</h3>
                <div className="text-2xl font-bold text-gray-900">
                  ${savingsResults.geothermalTotalCost.toLocaleString()}
                </div>
                <div className="text-sm text-gray-600 mt-2">
                  Complete heating + cooling solution
                </div>
              </div>
            </div>

            {/* System Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="p-6 bg-gray-50 rounded-lg">
                <h3 className="text-lg font-semibold mb-4">System Investment</h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>System Cost ({savingsResults.systemSize} tons)</span>
                    <span>${savingsResults.systemCost.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-green-600">
                    <span>MassSave Rebate</span>
                    <span>-${savingsResults.massSaveRebate.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-green-600">
                    <span>Federal Tax Credit (30%)</span>
                    <span>-${savingsResults.federalTaxCredit.toLocaleString()}</span>
                  </div>
                  <hr className="my-2" />
                  <div className="flex justify-between font-bold">
                    <span>Net Investment</span>
                    <span>${savingsResults.netSystemCost.toLocaleString()}</span>
                  </div>
                </div>
              </div>
              
              <div className="p-6 bg-blue-50 rounded-lg">
                <h3 className="text-lg font-semibold mb-4">Payback & Impact</h3>
                <div className="space-y-3">
                  <div>
                    <div className="text-2xl font-bold text-blue-600">
                      {savingsResults.paybackYears} years
                    </div>
                    <div className="text-sm text-gray-600">Simple payback period</div>
                  </div>
                  <div>
                    <div className="text-xl font-semibold text-green-600">
                      {savingsResults.co2Reduction.toLocaleString()} lbs
                    </div>
                    <div className="text-sm text-gray-600">CO₂ reduction per year</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Call to Action */}
            <div className="text-center p-6 bg-gradient-to-r from-green-500 to-blue-500 rounded-lg text-white">
              <h3 className="text-xl font-bold mb-2">Ready to Start Saving?</h3>
              <p className="mb-4">Get a detailed assessment and custom proposal for your home</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  onClick={() => setShowAssessment(true)}
                  className="bg-white text-green-600 hover:bg-gray-100 px-6 py-3"
                >
                  Get Full Home Assessment
                </Button>
                <Button 
                  onClick={() => window.open('tel:+1-555-GEO-HEAT', '_self')}
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-green-600 px-6 py-3"
                >
                  Call Now: (555) GEO-HEAT
                </Button>
              </div>
            </div>

            {/* Disclaimer */}
            <div className="mt-6 p-4 bg-gray-50 rounded-lg">
              <p className="text-xs text-gray-600">
                * Savings estimates are based on average Massachusetts utility rates, typical system performance, 
                and the information you provided. Actual savings may vary based on home characteristics, usage patterns, 
                and local utility rates. Professional site assessment required for accurate system sizing and costs.
              </p>
            </div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <div className="min-h-screen bg-white">
      {renderHeroSection()}
      {renderBenefitsSection()}
      {renderInstallationSection()}
      {renderFinancingSection()}
      {savingsResults && renderSavingsResults()}
      {renderFooter()}

      {renderCalculatorModal()}
      {renderAssessmentModal()}
      {renderEducationModal()}
    </div>
  )
}

export default App
