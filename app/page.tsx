'use client'

import { useState, useMemo } from 'react'
import { Button } from '@/components/ui/button'
import { Zap, Thermometer, Clock, Battery, AlertCircle, CheckCircle, AlertTriangle } from 'lucide-react'
import BatteryCard from '@/components/dashboard/battery-card'
import MetricsGrid from '@/components/dashboard/metrics-grid'
import InputPanel from '@/components/dashboard/input-panel'
import ThermalOptimization from '@/components/dashboard/thermal-optimization'
import ChargingRecommendations from '@/components/dashboard/charging-recommendations'

export default function Dashboard() {
  const [batteryVoltage, setBatteryVoltage] = useState(3.7)
  const [batteryCurrent, setBatteryCurrent] = useState(1.2)
  const [batteryTemp, setBatteryTemp] = useState(30.0)
  const [usageTime, setUsageTime] = useState(4000)
  const [batteryCapacity, setBatteryCapacity] = useState(40.0)
  const [chargingTime, setChargingTime] = useState(3.0)
  const [analyzed, setAnalyzed] = useState(false)

  // Mock ML model predictions
  const predictions = useMemo(() => {
    if (!analyzed) return null

    // Battery Health calculation (simplified ML model)
    const health = Math.max(0, Math.min(100, 100 - (usageTime / 6000) * 35 - (batteryTemp - 25) * 0.5))

    // RUL (Remaining Useful Life) in cycles
    const rul = Math.max(0, 5000 - usageTime + (25 - batteryTemp) * 10)

    // Thermal optimization
    let bestScore = Infinity
    let bestVoltage = 300
    let bestCurrent = 5
    let bestTemp = 40

    const batteryCapacityWh = batteryCapacity * 1000

    for (let current = 5; current <= 60; current += 2) {
      for (let voltage = 300; voltage <= 450; voltage += 10) {
        const tReq = batteryCapacityWh / (voltage * current)
        if (tReq <= chargingTime) {
          const power = voltage * current
          const temp = 25 + (current * 0.4) + (power / 50000) * 10 + Math.random() * 3
          const score = temp + current * 0.05

          if (score < bestScore) {
            bestScore = score
            bestVoltage = voltage
            bestCurrent = current
            bestTemp = temp
          }
        }
      }
    }

    return {
      health: Math.round(health * 100) / 100,
      rul: Math.floor(rul),
      voltage: bestVoltage,
      current: bestCurrent,
      temperature: Math.round(bestTemp * 100) / 100,
    }
  }, [analyzed, usageTime, batteryTemp, batteryCapacity, chargingTime])

  const handleAnalyze = () => {
    setAnalyzed(true)
  }

  const getThermalStatus = () => {
    if (!predictions) return null
    if (predictions.temperature < 40) return { status: 'Normal', icon: CheckCircle, color: 'text-primary' }
    if (predictions.temperature < 55) return { status: 'Moderate Risk', icon: AlertTriangle, color: 'text-yellow-400' }
    return { status: 'High Risk', icon: AlertCircle, color: 'text-destructive' }
  }

  const thermalStatus = getThermalStatus()

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border/40 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
              <Zap className="w-6 h-6 text-background" />
            </div>
            <h1 className="text-3xl font-bold accent-glow">EcoChargers</h1
>
          </div>
          <p className="text-sm text-muted-foreground">Smart EV Battery Assistant • AI-Powered Thermal Optimization</p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Input Panel */}
          <div className="lg:col-span-1">
            <InputPanel
              batteryVoltage={batteryVoltage}
              setBatteryVoltage={setBatteryVoltage}
              batteryCurrent={batteryCurrent}
              setBatteryCurrent={setBatteryCurrent}
              batteryTemp={batteryTemp}
              setBatteryTemp={setBatteryTemp}
              usageTime={usageTime}
              setUsageTime={setUsageTime}
              batteryCapacity={batteryCapacity}
              setBatteryCapacity={setBatteryCapacity}
              chargingTime={chargingTime}
              setChargingTime={setChargingTime}
              onAnalyze={handleAnalyze}
              isAnalyzed={analyzed}
            />
          </div>

          {/* Right Column - Results */}
          <div className="lg:col-span-2">
            {analyzed && predictions ? (
              <div className="space-y-6">
                {/* Battery Status Overview */}
                <div className="glass-card p-8">
                  <div className="flex items-start justify-between mb-6">
                    <div>
                      <h2 className="text-xl font-semibold mb-2">🔋 Battery Health Status</h2>
                      <p className="text-sm text-muted-foreground">Real-time analysis and predictions</p>
                    </div>
                    {thermalStatus && (
                      <div className={`status-badge ${
                        thermalStatus.status === 'Normal' ? 'status-good' :
                        thermalStatus.status === 'Moderate Risk' ? 'status-warning' :
                        'status-critical'
                      }`}>
                        <thermalStatus.icon className="w-4 h-4" />
                        <span>{thermalStatus.status}</span>
                      </div>
                    )}
                  </div>

                  <BatteryCard predictions={predictions} />
                </div>

                {/* Metrics Grid */}
                <MetricsGrid predictions={predictions} batteryTemp={batteryTemp} />

                {/* Thermal Optimization */}
                <ThermalOptimization predictions={predictions} />

                {/* Charging Recommendations */}
                <ChargingRecommendations 
                  predictions={predictions} 
                  batteryCapacity={batteryCapacity}
                  chargingTime={chargingTime}
                />
              </div>
            ) : (
              <div className="glass-card p-12 text-center">
                <Battery className="w-16 h-16 mx-auto text-muted-foreground mb-4 opacity-50" />
                <h3 className="text-lg font-semibold mb-2">Ready to Analyze Your Battery</h3>
                <p className="text-muted-foreground mb-6">Enter your battery specifications and click "Analyze EV Battery" to get started with AI-powered predictions and thermal optimization.</p>
                <Button onClick={handleAnalyze} className="btn-primary">
                  Analyze Battery Now
                </Button>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border/40 mt-16 py-8">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-sm text-muted-foreground text-center">
            EcoChargers combines AI-driven predictions with physics-based optimization to improve EV safety, extend battery lifespan, and promote sustainable mobility.
          </p>
        </div>
      </footer>
    </div>
  )
}
