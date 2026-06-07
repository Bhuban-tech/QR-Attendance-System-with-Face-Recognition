'use client'

import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Search } from 'lucide-react'
import type { Student, Status } from '@/lib/mock-data'
import { Avatar } from '@/components/ui/avatar'
import { StatusBadge } from '@/components/ui/status-badge'
import { cn } from '@/lib/utils'

const FILTERS: { label: string; value: Status | 'all' }[] = [
  { label: 'All', value: 'all' },
  { label: 'Present', value: 'present' },
  { label: 'Late', value: 'late' },
  { label: 'Absent', value: 'absent' },
]

export function AttendanceTable({ students }: { students: Student[] }) {
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState<Status | 'all'>('all')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return students.filter((s) => {
      const matchesQuery =
        !q || s.name.toLowerCase().includes(q) || s.rollNo.toLowerCase().includes(q)
      const matchesFilter = filter === 'all' || s.status === filter
      return matchesQuery && matchesFilter
    })
  }, [students, query, filter])

  return (
    <div className="glass rounded-2xl border border-border p-4">
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-lg font-semibold">Live Attendance</h2>
        <div className="flex items-center gap-2 rounded-xl border border-border bg-surface-light px-3 py-2">
          <Search className="h-4 w-4 text-muted-foreground" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search name or roll no"
            className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground sm:w-48"
          />
        </div>
      </div>

      <div className="mb-3 flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button
            key={f.value}
            onClick={() => setFilter(f.value)}
            className={cn(
              'rounded-full px-3 py-1 text-xs font-medium transition',
              filter === f.value
                ? 'gradient-primary text-white'
                : 'bg-surface-light text-muted-foreground hover:text-foreground',
            )}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="scrollbar-thin max-h-[420px] overflow-y-auto">
        <div className="flex flex-col gap-2">
          {filtered.map((s, i) => (
            <motion.div
              key={s.id}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: Math.min(i * 0.02, 0.3) }}
              className="flex items-center gap-3 rounded-xl bg-surface-light/60 p-3"
            >
              <Avatar name={s.name} size="sm" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{s.name}</p>
                <p className="text-xs text-muted-foreground">{s.rollNo}</p>
              </div>
              <div className="hidden text-right sm:block">
                <p className="text-xs text-muted-foreground">{s.timestamp ?? '—'}</p>
                {s.confidence != null && (
                  <p className="text-xs font-medium text-primary">{s.confidence}% match</p>
                )}
              </div>
              <StatusBadge status={s.status} />
            </motion.div>
          ))}
          {filtered.length === 0 && (
            <p className="py-8 text-center text-sm text-muted-foreground">
              No students found.
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
