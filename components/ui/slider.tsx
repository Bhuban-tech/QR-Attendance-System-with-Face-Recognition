'use client'

import { cn } from '@/lib/utils'

export function Slider({
  value,
  onChange,
  min = 0,
  max = 100,
  step = 1,
}: {
  value: number
  onChange: (v: number) => void
  min?: number
  max?: number
  step?: number
}) {
  const pct = ((value - min) / (max - min)) * 100
  return (
    <input
      type="range"
      min={min}
      max={max}
      step={step}
      value={value}
      onChange={(e) => onChange(Number(e.target.value))}
      aria-label="Slider"
      className={cn(
        'h-2 w-full cursor-pointer appearance-none rounded-full bg-surface-light',
        '[&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-primary [&::-webkit-slider-thumb]:shadow',
      )}
      style={{
        background: `linear-gradient(to right, #8b5cf6 ${pct}%, var(--surface-light) ${pct}%)`,
      }}
    />
  )
}
