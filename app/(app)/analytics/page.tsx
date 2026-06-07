'use client'

import { TrendingUp, Users, CalendarDays, Award } from 'lucide-react'
import { Container } from '@/components/layout/container'
import { PageHeader } from '@/components/layout/page-header'
import { StatsCard } from '@/components/ui/stats-card'
import { Ring } from '@/components/ui/ring'
import { WeeklyChart } from '@/components/features/weekly-chart'
import { Heatmap } from '@/components/features/heatmap'
import { COURSE_ATTENDANCE } from '@/lib/mock-data'

export default function AnalyticsPage() {
  return (
    <Container>
      <PageHeader title="Analytics" subtitle="Attendance insights & trends" back={false} />

      <div className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatsCard label="Avg. Attendance" value={91} suffix="%" icon={TrendingUp} accent="primary" />
        <StatsCard label="Total Students" value={44} icon={Users} accent="success" />
        <StatsCard label="Sessions" value={38} icon={CalendarDays} accent="warning" />
        <StatsCard label="Best Course" value="94" suffix="%" icon={Award} accent="primary" />
      </div>

      <div className="mb-6">
        <WeeklyChart />
      </div>

      <div className="mb-6 grid gap-4 lg:grid-cols-2">
        <div className="glass rounded-2xl border border-border p-5">
          <h2 className="mb-4 text-lg font-semibold">Course Breakdown</h2>
          <div className="flex flex-col gap-4">
            {COURSE_ATTENDANCE.map((c) => (
              <div key={c.name}>
                <div className="mb-1.5 flex items-center justify-between text-sm">
                  <span>{c.name}</span>
                  <span className="font-semibold text-primary">{c.value}%</span>
                </div>
                <div className="h-2.5 overflow-hidden rounded-full bg-surface-light">
                  <div
                    className="gradient-primary h-full rounded-full"
                    style={{ width: `${c.value}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="glass flex flex-col items-center justify-center gap-3 rounded-2xl border border-border p-5">
          <h2 className="text-lg font-semibold">Overall Rate</h2>
          <Ring value={91} label="this term" />
        </div>
      </div>

      <Heatmap />
    </Container>
  )
}
