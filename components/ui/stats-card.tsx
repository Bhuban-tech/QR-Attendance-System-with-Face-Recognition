'use client'

import { motion } from 'framer-motion'
import type { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'
import { CounterAnimation } from '@/components/effects/counter-animation'
import { TiltCard } from '@/components/effects/tilt-card'

export function StatsCard({
  label,
  value,
  icon: Icon,
  accent = 'primary',
  suffix,
  trend,
  spark,
}: {
  label: string
  value: number
  icon: LucideIcon
  accent?: 'primary' | 'success' | 'warning' | 'error'
  suffix?: string
  trend?: number
  spark?: number[]
}) {
  const accents: Record<string, string> = {
    primary: 'text-primary bg-primary/15',
    success: 'text-success bg-success/15',
    warning: 'text-warning bg-warning/15',
    error: 'text-error bg-error/15',
  }
  const stroke: Record<string, string> = {
    primary: '#8b5cf6',
    success: '#10b981',
    warning: '#f59e0b',
    error: '#ef4444',
  }

  return (
    <TiltCard max={6}>
      <motion.div
        whileHover={{ y: -4 }}
        className="glass gradient-border relative overflow-hidden rounded-2xl border border-border p-4"
      >
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">{label}</span>
          <span className={cn('relative rounded-lg p-2', accents[accent])}>
            <span className="absolute inset-0 animate-spin rounded-lg opacity-30 [animation-duration:6s] gradient-primary" />
            <Icon className="relative h-4 w-4" />
          </span>
        </div>
        <div className="mt-3 flex items-end justify-between gap-2">
          <p className="text-2xl font-bold tracking-tight">
            <CounterAnimation value={value} />
            {suffix && <span className="text-base text-muted-foreground">{suffix}</span>}
          </p>
          {spark && <Sparkline data={spark} color={stroke[accent]} />}
        </div>
        {typeof trend === 'number' && (
          <p className={cn('mt-1 text-xs font-medium', trend >= 0 ? 'text-success' : 'text-error')}>
            {trend >= 0 ? '▲' : '▼'} {Math.abs(trend)}% vs last week
          </p>
        )}
      </motion.div>
    </TiltCard>
  )
}

function Sparkline({ data, color }: { data: number[]; color: string }) {
  const max = Math.max(...data)
  const min = Math.min(...data)
  const range = max - min || 1
  const w = 56
  const h = 24
  const pts = data
    .map((d, i) => {
      const x = (i / (data.length - 1)) * w
      const y = h - ((d - min) / range) * h
      return `${x},${y}`
    })
    .join(' ')
  return (
    <svg width={w} height={h} className="shrink-0" aria-hidden="true">
      <motion.polyline
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.2, ease: 'easeOut' }}
        points={pts}
        fill="none"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
