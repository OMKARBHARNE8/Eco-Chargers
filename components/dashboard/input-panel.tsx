'use client';

import React, { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Zap } from 'lucide-react'

interface InputPanelProps {
  batteryVoltage: number
  setBatteryVoltage: (value: number) => void
  batteryCurrent: number
  setBatteryCurrent: (value: number) => void
  batteryTemp: number
  setBatteryTemp: (value: number) => void
  usageTime: number
  setUsageTime: (value: number) => void
  batteryCapacity: number
  setBatteryCapacity: (value: number) => void
  chargingTime: number
  setChargingTime: (value: number) => void
  onAnalyze: () => void
  isAnalyzed: boolean
}

export default function InputPanel({
  batteryVoltage,
  setBatteryVoltage,
  batteryCurrent,
  setBatteryCurrent,
  batteryTemp,
  setBatteryTemp,
  usageTime,
  setUsageTime,
  batteryCapacity,
  setBatteryCapacity,
  chargingTime,
  setChargingTime,
  onAnalyze,
  isAnalyzed,
}: InputPanelProps) {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <div className="glass-card p-6 space-y-6 sticky top-24" suppressHydrationWarning>
      <div>
        <h3 className="text-lg font-semibold mb-1">Battery Inputs</h3>
        <p className="text-xs text-muted-foreground">Enter your battery specifications</p>
      </div>

      {/* Battery Inputs Section */}
      <div className="space-y-4" suppressHydrationWarning>
        <div suppressHydrationWarning>
          <label className="metric-label">Battery Voltage (V)</label>
          <input
            type="number"
            step="0.1"
            value={batteryVoltage || ''}
            onChange={(e) => setBatteryVoltage(e.target.value === '' ? 0 : parseFloat(e.target.value))}
            className="glass-input w-full mt-1 px-3 py-2"
            suppressHydrationWarning
          />
        </div>

        <div suppressHydrationWarning>
          <label className="metric-label">Battery Current (A)</label>
          <input
            type="number"
            step="0.1"
            value={batteryCurrent || ''}
            onChange={(e) => setBatteryCurrent(e.target.value === '' ? 0 : parseFloat(e.target.value))}
            className="glass-input w-full mt-1 px-3 py-2"
            suppressHydrationWarning
          />
        </div>

        <div suppressHydrationWarning>
          <label className="metric-label">Temperature (°C)</label>
          <input
            type="number"
            step="0.1"
            value={batteryTemp || ''}
            onChange={(e) => setBatteryTemp(e.target.value === '' ? 0 : parseFloat(e.target.value))}
            className="glass-input w-full mt-1 px-3 py-2"
            suppressHydrationWarning
          />
        </div>

        <div suppressHydrationWarning>
          <label className="metric-label">Usage Time / Cycles</label>
          <input
            type="number"
            step="100"
            value={usageTime || ''}
            onChange={(e) => setUsageTime(e.target.value === '' ? 0 : parseFloat(e.target.value))}
            className="glass-input w-full mt-1 px-3 py-2"
            suppressHydrationWarning
          />
        </div>
      </div>

      {/* Charging Inputs Section */}
      <div className="border-t border-border/40 pt-4" suppressHydrationWarning>
        <h4 className="metric-label mb-4">Charging & Thermal</h4>

        <div className="space-y-4" suppressHydrationWarning>
          <div suppressHydrationWarning>
            <label className="metric-label">Battery Capacity (kWh)</label>
            <input
              type="number"
              step="0.1"
              value={batteryCapacity || ''}
              onChange={(e) => setBatteryCapacity(e.target.value === '' ? 0 : parseFloat(e.target.value))}
              className="glass-input w-full mt-1 px-3 py-2"
              suppressHydrationWarning
            />
          </div>

          <div suppressHydrationWarning>
            <label className="metric-label">Charging Time (hours)</label>
            <input
              type="number"
              step="0.1"
              value={chargingTime || ''}
              onChange={(e) => setChargingTime(e.target.value === '' ? 0 : parseFloat(e.target.value))}
              className="glass-input w-full mt-1 px-3 py-2"
              suppressHydrationWarning
            />
          </div>
        </div>
      </div>

      {/* Action Button */}
      <Button
        onClick={onAnalyze}
        className="btn-primary w-full gap-2"
      >
        <Zap className="w-4 h-4" />
        {isAnalyzed ? 'Update Analysis' : 'Analyze Battery'}
      </Button>

      {/* Info */}
      <div className="bg-primary/10 border border-primary/30 rounded-lg p-3">
        <p className="text-xs text-primary">
          💡 <strong>Tip:</strong> Adjust parameters to see real-time predictions update instantly.
        </p>
      </div>
    </div>
  )
}
