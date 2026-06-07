'use client'

import { useRouter } from 'next/navigation'
import {
  Bell,
  Mail,
  ScanFace,
  MapPin,
  LogOut,
  Shield,
  ChevronRight,
} from 'lucide-react'
import { Container } from '@/components/layout/container'
import { PageHeader } from '@/components/layout/page-header'
import { Avatar } from '@/components/ui/avatar'
import { Toggle } from '@/components/ui/toggle'
import { Slider } from '@/components/ui/slider'
import { useAuthStore } from '@/stores/auth-store'
import { useSettingsStore } from '@/stores/settings-store'

export default function SettingsPage() {
  const router = useRouter()
  const { user, logout } = useAuthStore()
  const s = useSettingsStore()
  const name = user?.name ?? 'Professor'

  function handleLogout() {
    logout()
    router.push('/')
  }

  return (
    <Container>
      <PageHeader title="Settings" subtitle="Manage your account" back={false} />

      {/* Profile */}
      <div className="glass mb-5 flex items-center gap-4 rounded-2xl border border-border p-5">
        <Avatar name={name} size="lg" />
        <div className="min-w-0 flex-1">
          <h2 className="truncate text-lg font-semibold capitalize">{name}</h2>
          <p className="truncate text-sm text-muted-foreground">
            {user?.email ?? 'instructor@scanin.app'}
          </p>
        </div>
        <span className="rounded-full bg-primary/15 px-3 py-1 text-xs font-medium text-primary">
          Instructor
        </span>
      </div>

      {/* Notifications */}
      <Section title="Notifications">
        <Row icon={Bell} label="Push notifications">
          <Toggle checked={s.notifications} onChange={(v) => s.setField('notifications', v)} label="Push notifications" />
        </Row>
        <Row icon={Mail} label="Email alerts">
          <Toggle checked={s.emailAlerts} onChange={(v) => s.setField('emailAlerts', v)} label="Email alerts" />
        </Row>
      </Section>

      {/* Face recognition */}
      <Section title="Face Recognition">
        <Row icon={ScanFace} label="Enable face verification">
          <Toggle checked={s.faceRecognition} onChange={(v) => s.setField('faceRecognition', v)} label="Face verification" />
        </Row>
        <div className="px-4 py-4">
          <div className="mb-2 flex items-center justify-between text-sm">
            <span>Confidence threshold</span>
            <span className="font-semibold text-primary">{s.confidenceThreshold}%</span>
          </div>
          <Slider
            value={s.confidenceThreshold}
            onChange={(v) => s.setField('confidenceThreshold', v)}
            min={50}
            max={99}
          />
        </div>
      </Section>

      {/* Privacy */}
      <Section title="Privacy & Location">
        <Row icon={MapPin} label="Location check-in">
          <Toggle checked={s.locationCheck} onChange={(v) => s.setField('locationCheck', v)} label="Location check-in" />
        </Row>
        <button className="flex w-full items-center gap-3 px-4 py-4 text-left text-sm">
          <Shield className="h-5 w-5 text-muted-foreground" />
          <span className="flex-1">Privacy policy</span>
          <ChevronRight className="h-4 w-4 text-muted-foreground" />
        </button>
      </Section>

      <button
        onClick={handleLogout}
        className="flex w-full items-center justify-center gap-2 rounded-2xl border border-error/30 bg-error/10 py-3 font-semibold text-error transition hover:bg-error/20"
      >
        <LogOut className="h-5 w-5" /> Sign Out
      </button>
    </Container>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-5">
      <h3 className="mb-2 px-1 text-sm font-medium text-muted-foreground">{title}</h3>
      <div className="glass divide-y divide-border rounded-2xl border border-border">
        {children}
      </div>
    </div>
  )
}

function Row({
  icon: Icon,
  label,
  children,
}: {
  icon: typeof Bell
  label: string
  children: React.ReactNode
}) {
  return (
    <div className="flex items-center gap-3 px-4 py-4">
      <Icon className="h-5 w-5 text-muted-foreground" />
      <span className="flex-1 text-sm">{label}</span>
      {children}
    </div>
  )
}
