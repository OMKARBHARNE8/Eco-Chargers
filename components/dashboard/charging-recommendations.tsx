import React from 'react'
import { Zap, Clock, AlertCircle, TrendingUp } from 'lucide-react'

interface ChargingRecommendationsProps {
  predictions: {
    health: number
    rul: number
    voltage: number
    current: number
    temperature: number
  }
  batteryCapacity: number
  chargingTime: number
}

export default function ChargingRecommendations({
  predictions,
  batteryCapacity,
  chargingTime,
}: ChargingRecommendationsProps) {
  const power = predictions.voltage * predictions.current
  const timeRequired = (batteryCapacity * 1000) / power

  const efficiency = Math.min(100, (batteryCapacity * 1000) / (predictions.voltage * predictions.current * chargingTime) * 100)

  return (
    <div className="glass-card p-8">
      <div className="flex items-start justify-between mb-6">
        <div>
          <h2 className="text-xl font-semibold mb-2 flex items-center gap-2">
            <Zap className="w-5 h-5 text-primary" />
            Smart Charging Recommendations
          </h2>
          <p className="text-sm text-muted-foreground">Optimized for battery lifespan and safety</p>
        </div>
      </div>

      <div className="space-y-4">
        {/* Recommended Configuration */}
        <div className="bg-gradient-to-br from-primary/20 to-secondary/20 border border-primary/30 rounded-lg p-6">
          <h3 className="font-semibold text-foreground mb-4">Optimal Charging Configuration</h3>

          <div className="grid grid-cols-3 gap-4">
            <div className="bg-background/40 rounded-lg p-4">
              <div className="text-xs text-muted-foreground uppercase tracking-wider mb-2">Voltage</div>
              <div className="text-2xl font-bold text-primary">{predictions.voltage}V</div>
              <div className="text-xs text-muted-foreground mt-1">Recommended</div>
            </div>

            <div className="bg-background/40 rounded-lg p-4">
              <div className="text-xs text-muted-foreground uppercase tracking-wider mb-2">Current</div>
              <div className="text-2xl font-bold text-secondary">{predictions.current}A</div>
              <div className="text-xs text-muted-foreground mt-1">Optimal Rate</div>
            </div>

            <div className="bg-background/40 rounded-lg p-4">
              <div className="text-xs text-muted-foreground uppercase tracking-wider mb-2">Power</div>
              <div className="text-2xl font-bold text-primary">{Math.round(power)}W</div>
              <div className="text-xs text-muted-foreground mt-1">Output</div>
            </div>
          </div>
        </div>

        {/* Charging Timeline */}
        <div className="bg-background/40 rounded-lg p-4">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-semibold flex items-center gap-2">
              <Clock className="w-4 h-4 text-primary" />
              Estimated Charging Time
            </span>
            <span className="text-lg font-bold text-primary">{Math.round(timeRequired * 60)} minutes</span>
          </div>

          <div className="space-y-2 text-sm">
            <div className="flex justify-between text-muted-foreground">
              <span>Battery Capacity</span>
              <span className="text-foreground font-semibold">{batteryCapacity} kWh</span>
            </div>
            <div className="flex justify-between text-muted-foreground">
              <span>Available Time</span>
              <span className="text-foreground font-semibold">{chargingTime} hours</span>
            </div>
            <div className="flex justify-between text-muted-foreground border-t border-border/40 pt-2 mt-2">
              <span>Efficiency</span>
              <span className={`font-semibold ${efficiency > 80 ? 'text-primary' : 'text-yellow-400'}`}>
                {Math.round(efficiency)}%
              </span>
            </div>
          </div>
        </div>

        {/* Status & Warnings */}
        <div className="space-y-3">
          {/* Time Availability */}
          {timeRequired > chargingTime ? (
            <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4 flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
              <div className="text-sm">
                <div className="font-semibold text-yellow-300 mb-1">Insufficient Time</div>
                <p className="text-yellow-200/80">
                  Current setup requires {Math.round(timeRequired * 60)} minutes but only {Math.round(chargingTime * 60)} minutes available.
                  Consider reducing current or increasing capacity.
                </p>
              </div>
            </div>
          ) : (
            <div className="bg-primary/10 border border-primary/30 rounded-lg p-4 flex items-start gap-3">
              <TrendingUp className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <div className="text-sm">
                <div className="font-semibold text-primary mb-1">Charging Optimal</div>
                <p className="text-primary/80">
                  Sufficient time available. Battery will be {Math.round((chargingTime / timeRequired) * 100)}% charged within your timeframe.
                </p>
              </div>
            </div>
          )}

          {/* Temperature Warning */}
          {predictions.temperature >= 55 && (
            <div className="bg-destructive/10 border border-destructive/30 rounded-lg p-4 flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
              <div className="text-sm">
                <div className="font-semibold text-destructive mb-1">Temperature Alert</div>
                <p className="text-destructive/80">
                  Current temperature {predictions.temperature}°C exceeds safe threshold. Reduce charging current or allow battery to cool.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Best Practices */}
        <div className="bg-secondary/10 border border-secondary/30 rounded-lg p-4">
          <h4 className="text-sm font-semibold text-secondary mb-3 flex items-center gap-2">
            <Zap className="w-4 h-4" />
            Best Practices
          </h4>
          <ul className="text-xs text-muted-foreground space-y-2">
            <li>✓ Always use recommended voltage and current values</li>
            <li>✓ Monitor battery temperature during charging</li>
            <li>✓ Avoid charging at extreme temperatures</li>
            <li>✓ Don't leave battery fully charged for extended periods</li>
            <li>✓ Use slow charging (lower current) for better longevity</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
