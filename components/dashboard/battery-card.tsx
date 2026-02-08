import React from 'react'

interface BatteryCardProps {
  predictions: {
    health: number
    rul: number
    voltage: number
    current: number
    temperature: number
  }
}

export default function BatteryCard({ predictions }: BatteryCardProps) {
  const healthPercentage = predictions.health

  return (
    <div className="space-y-6">
      {/* Health Gauge */}
      <div className="flex items-center gap-6">
        <div className="relative w-40 h-40">
          <svg viewBox="0 0 120 120" className="w-full h-full -rotate-90">
            {/* Background circle */}
            <circle cx="60" cy="60" r="50" fill="none" stroke="currentColor" strokeWidth="8" className="text-border opacity-30" />
            {/* Progress circle */}
            <circle
              cx="60"
              cy="60"
              r="50"
              fill="none"
              stroke="currentColor"
              strokeWidth="8"
              strokeDasharray={`${(healthPercentage / 100) * 314} 314`}
              className="text-primary transition-all duration-500"
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <div className="text-3xl font-bold text-primary">{Math.round(healthPercentage)}%</div>
            <div className="text-xs text-muted-foreground uppercase tracking-wider">Health</div>
          </div>
        </div>

        {/* Stats */}
        <div className="space-y-4 flex-1">
          <div>
            <div className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Remaining Useful Life</div>
            <div className="text-2xl font-bold text-primary">{predictions.rul.toLocaleString()} <span className="text-sm">cycles</span></div>
          </div>
          <div>
            <div className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Current State</div>
            <div className="text-sm text-foreground">
              {healthPercentage >= 80 ? '✅ Excellent' : healthPercentage >= 60 ? '⚠️ Good' : '🔴 Degraded'}
            </div>
          </div>
        </div>
      </div>

      {/* Health Status Bar */}
      <div>
        <div className="flex justify-between items-center mb-3">
          <span className="text-xs text-muted-foreground uppercase tracking-wider">Health Degradation</span>
          <span className="text-xs font-semibold text-foreground">{Math.round((100 - healthPercentage) * 100) / 100}%</span>
        </div>
        <div className="w-full h-2 bg-border/40 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-primary to-secondary transition-all duration-500"
            style={{ width: `${healthPercentage}%` }}
          />
        </div>
      </div>
    </div>
  )
}
