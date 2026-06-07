'use client'

import { HEATMAP } from '@/lib/mock-data'

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']
const LEVELS = [
  'bg-surface-light',
  'bg-primary/30',
  'bg-primary/50',
  'bg-primary/70',
  'bg-primary',
]

export function Heatmap() {
  return (
    <div className="glass rounded-2xl border border-border p-5">
      <h2 className="mb-4 text-lg font-semibold">Attendance Patterns</h2>
      <div className="flex gap-3">
        <div className="flex flex-col justify-between py-1 text-xs text-muted-foreground">
          {DAYS.map((d) => (
            <span key={d} className="h-6 leading-6">
              {d}
            </span>
          ))}
        </div>
        <div className="flex flex-1 gap-2">
          {HEATMAP.map((week, wi) => (
            <div key={wi} className="flex flex-1 flex-col gap-2">
              {week.map((level, di) => (
                <div
                  key={di}
                  title={`Week ${wi + 1}, ${DAYS[di]}`}
                  className={`h-6 rounded-md ${LEVELS[level]}`}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className="mt-4 flex items-center justify-end gap-1.5 text-xs text-muted-foreground">
        <span>Less</span>
        {LEVELS.map((l, i) => (
          <span key={i} className={`h-3 w-3 rounded-sm ${l}`} />
        ))}
        <span>More</span>
      </div>
    </div>
  )
}
