'use client'

import { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Download, Calendar, ChevronRight, Users } from 'lucide-react'
import { Container } from '@/components/layout/container'
import { PageHeader } from '@/components/layout/page-header'
import { SESSIONS } from '@/lib/mock-data'
import { formatShortDate, percent } from '@/lib/formatters'

export default function HistoryPage() {
  const [from, setFrom] = useState('')
  const [to, setTo] = useState('')
  const [open, setOpen] = useState<string | null>(null)

  const filtered = useMemo(() => {
    return SESSIONS.filter((s) => {
      if (from && s.date < from) return false
      if (to && s.date > to) return false
      return true
    })
  }, [from, to])

  function exportCsv() {
    const rows = [
      ['Course', 'Date', 'Start', 'End', 'Present', 'Total'],
      ...filtered.map((s) => [
        s.course,
        s.date,
        s.startTime,
        s.endTime,
        String(s.presentCount),
        String(s.totalStudents),
      ]),
    ]
    const csv = rows.map((r) => r.join(',')).join('\n')
    const blob = new Blob([csv], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'attendance-history.csv'
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <Container>
      <PageHeader
        title="History"
        subtitle="Past attendance sessions"
        back={false}
        action={
          <button
            onClick={exportCsv}
            className="gradient-primary flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium text-white"
          >
            <Download className="h-4 w-4" /> Export
          </button>
        }
      />

      <div className="glass mb-5 flex flex-col gap-3 rounded-2xl border border-border p-4 sm:flex-row sm:items-center">
        <Calendar className="hidden h-5 w-5 text-primary sm:block" />
        <DateField label="From" value={from} onChange={setFrom} />
        <DateField label="To" value={to} onChange={setTo} />
      </div>

      <div className="flex flex-col gap-3">
        {filtered.map((s) => {
          const rate = percent(s.presentCount, s.totalStudents)
          const isOpen = open === s.id
          return (
            <div key={s.id} className="glass overflow-hidden rounded-2xl border border-border">
              <button
                onClick={() => setOpen(isOpen ? null : s.id)}
                className="flex w-full items-center gap-3 p-4 text-left"
              >
                <div className="gradient-primary flex h-11 w-11 items-center justify-center rounded-xl text-white">
                  <Users className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium">{s.course}</p>
                  <p className="text-xs text-muted-foreground">
                    {formatShortDate(s.date)} · {s.startTime}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-primary">{rate}%</p>
                  <p className="text-xs text-muted-foreground">
                    {s.presentCount}/{s.totalStudents}
                  </p>
                </div>
                <ChevronRight
                  className={`h-5 w-5 text-muted-foreground transition-transform ${isOpen ? 'rotate-90' : ''}`}
                />
              </button>
              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden border-t border-border"
                  >
                    <div className="grid grid-cols-2 gap-3 p-4 text-sm sm:grid-cols-4">
                      <Detail label="Start" value={s.startTime} />
                      <Detail label="End" value={s.endTime} />
                      <Detail label="Present" value={`${s.presentCount}`} />
                      <Detail label="Absent" value={`${s.totalStudents - s.presentCount}`} />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )
        })}
        {filtered.length === 0 && (
          <p className="py-12 text-center text-sm text-muted-foreground">
            No sessions in this range.
          </p>
        )}
      </div>
    </Container>
  )
}

function DateField({
  label,
  value,
  onChange,
}: {
  label: string
  value: string
  onChange: (v: string) => void
}) {
  return (
    <label className="flex flex-1 items-center gap-2 rounded-xl border border-border bg-surface-light px-3 py-2 text-sm">
      <span className="text-muted-foreground">{label}</span>
      <input
        type="date"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-transparent text-foreground outline-none [color-scheme:dark]"
      />
    </label>
  )
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-surface-light px-3 py-2">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="font-medium">{value}</p>
    </div>
  )
}
