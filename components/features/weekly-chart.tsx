'use client'

import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { WEEKLY_DATA } from '@/lib/mock-data'

export function WeeklyChart() {
  return (
    <div className="glass rounded-2xl border border-border p-5">
      <h2 className="mb-4 text-lg font-semibold">Weekly Attendance</h2>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={WEEKLY_DATA} barGap={4}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" vertical={false} />
            <XAxis dataKey="day" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
            <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
            <Tooltip
              cursor={{ fill: 'rgba(139,92,246,0.08)' }}
              contentStyle={{
                background: '#1a1a2e',
                border: '1px solid rgba(148,163,184,0.2)',
                borderRadius: 12,
                color: '#f8fafc',
              }}
            />
            <Bar dataKey="present" fill="#8b5cf6" radius={[4, 4, 0, 0]} stackId="a" />
            <Bar dataKey="late" fill="#f59e0b" radius={[4, 4, 0, 0]} stackId="a" />
            <Bar dataKey="absent" fill="#ef4444" radius={[4, 4, 0, 0]} stackId="a" />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-3 flex flex-wrap gap-4 text-xs text-muted-foreground">
        <Legend color="#8b5cf6" label="Present" />
        <Legend color="#f59e0b" label="Late" />
        <Legend color="#ef4444" label="Absent" />
      </div>
    </div>
  )
}

function Legend({ color, label }: { color: string; label: string }) {
  return (
    <span className="flex items-center gap-1.5">
      <span className="h-2.5 w-2.5 rounded-sm" style={{ background: color }} />
      {label}
    </span>
  )
}
