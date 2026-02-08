import React from 'react'
import { Zap, Thermometer, Gauge, TrendingUp } from 'lucide-react'

interface MetricsGridProps {
  predictions: {
    health: number
    rul: number
    voltage: number
    current: number
    temperature: number
  }
  batteryTemp: number
}

export default function MetricsGrid({ predictions, batteryTemp }: MetricsGridProps) {
  const metrics = [
    {
      icon: Zap,
      label: 'Voltage',
      value: `${predictions.voltage}V`,
      subtext: 'Recommended',
      color: 'text-primary',
    },
    {
      icon: Gauge,
      label: 'Current',
      value: `${predictions.current}A`,
      subtext: 'Optimal',
      color: 'text-secondary',
    },
    {
      icon: Thermometer,
      label: 'Temperature',
      value: `${predictions.temperature}°C`,
      subtext: predictions.temperature < 40 ? 'Normal' : predictions.temperature < 55 ? 'Caution' : 'Critical',
      color: predictions.temperature < 40 ? 'text-primary' : predictions.temperature < 55 ? 'text-yellow-400' : 'text-destructive',
    },
    {
      icon: TrendingUp,
      label: 'Power Output',
      value: `${Math.round(predictions.voltage * predictions.current)}W`,
      subtext: 'Current',
      color: 'text-primary',
    },
  ]

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {metrics.map((metric, idx) => {
        const Icon = metric.icon
        return (
          <div key={idx} className="metric-card">
            <div className="flex items-start justify-between">
              <div>
                <div className="metric-label">{metric.label}</div>
                <div className={`metric-value ${metric.color}`}>{metric.value}</div>
              </div>
              <Icon className={`w-8 h-8 ${metric.color} opacity-60`} />
            </div>
            <div className="text-xs text-muted-foreground">{metric.subtext}</div>
          </div>
        )
      })}
    </div>
  )
}
