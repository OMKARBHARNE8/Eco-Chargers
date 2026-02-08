import React from 'react'
import { Thermometer, TrendingDown, AlertTriangle, CheckCircle } from 'lucide-react'

interface ThermalOptimizationProps {
  predictions: {
    health: number
    rul: number
    voltage: number
    current: number
    temperature: number
  }
}

export default function ThermalOptimization({ predictions }: ThermalOptimizationProps) {
  const getThermalStatus = () => {
    if (predictions.temperature < 40) {
      return {
        status: '✅ Thermal Condition Normal',
        color: 'text-primary',
        bgColor: 'bg-primary/10',
        borderColor: 'border-primary/30',
        icon: CheckCircle,
      }
    }
    if (predictions.temperature < 55) {
      return {
        status: '⚠️ Moderate Thermal Risk',
        color: 'text-yellow-400',
        bgColor: 'bg-yellow-400/10',
        borderColor: 'border-yellow-400/30',
        icon: AlertTriangle,
      }
    }
    return {
      status: '🔥 High Overheating Risk',
      color: 'text-destructive',
      bgColor: 'bg-destructive/10',
      borderColor: 'border-destructive/30',
      icon: AlertTriangle,
    }
  }

  const thermalStatus = getThermalStatus()
  const Icon = thermalStatus.icon

  return (
    <div className="glass-card p-8">
      <div className="flex items-start justify-between mb-6">
        <div>
          <h2 className="text-xl font-semibold mb-2 flex items-center gap-2">
            <Thermometer className="w-5 h-5 text-primary" />
            Thermal Safety Assessment
          </h2>
          <p className="text-sm text-muted-foreground">Physics-based ML hybrid optimization</p>
        </div>
      </div>

      {/* Status Alert */}
      <div className={`${thermalStatus.bgColor} border ${thermalStatus.borderColor} rounded-lg p-4 mb-6`}>
        <div className="flex items-center gap-3">
          <Icon className={`w-5 h-5 ${thermalStatus.color} flex-shrink-0`} />
          <span className={`font-semibold ${thermalStatus.color}`}>{thermalStatus.status}</span>
        </div>
      </div>

      {/* Detailed Metrics */}
      <div className="space-y-4">
        <div className="bg-background/40 rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-muted-foreground">Operating Temperature</span>
            <span className={`text-lg font-bold ${
              predictions.temperature < 40 ? 'text-primary' :
              predictions.temperature < 55 ? 'text-yellow-400' :
              'text-destructive'
            }`}>
              {predictions.temperature}°C
            </span>
          </div>
          <div className="w-full h-2 bg-border/40 rounded-full overflow-hidden">
            <div
              className={`h-full bg-gradient-to-r ${
                predictions.temperature < 40 ? 'from-primary to-secondary' :
                predictions.temperature < 55 ? 'from-yellow-400 to-orange-400' :
                'from-destructive to-red-600'
              } transition-all duration-500`}
              style={{ width: `${Math.min((predictions.temperature / 80) * 100, 100)}%` }}
            />
          </div>
          <div className="flex justify-between text-xs text-muted-foreground mt-2">
            <span>0°C</span>
            <span>Optimal: 25-40°C</span>
            <span>80°C</span>
          </div>
        </div>

        {/* Recommendations */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-background/40 rounded-lg p-4">
            <div className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Max Safe Temp</div>
            <div className="text-2xl font-bold text-primary">55°C</div>
            <div className="text-xs text-muted-foreground mt-1">⚠️ Caution threshold</div>
          </div>
          <div className="bg-background/40 rounded-lg p-4">
            <div className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Thermal Impact</div>
            <div className={`text-2xl font-bold ${
              predictions.temperature < 40 ? 'text-primary' :
              predictions.temperature < 55 ? 'text-yellow-400' :
              'text-destructive'
            }`}>
              {predictions.temperature < 40 ? 'Minimal' : predictions.temperature < 55 ? 'Moderate' : 'Critical'}
            </div>
          </div>
        </div>

        {/* Heat Management Tips */}
        <div className="bg-secondary/10 border border-secondary/30 rounded-lg p-4">
          <h4 className="text-sm font-semibold text-secondary mb-2 flex items-center gap-2">
            <TrendingDown className="w-4 h-4" />
            Thermal Management Tips
          </h4>
          <ul className="text-xs text-muted-foreground space-y-1">
            <li>✓ Charge at lower current rates to reduce heat generation</li>
            <li>✓ Avoid charging in direct sunlight or hot environments</li>
            <li>✓ Ensure proper ventilation around the battery pack</li>
            <li>✓ Use climate control features during long charging sessions</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
