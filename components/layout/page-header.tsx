'use client'

import { useRouter } from 'next/navigation'
import { ChevronLeft } from 'lucide-react'

export function PageHeader({
  title,
  subtitle,
  back = true,
  action,
}: {
  title: string
  subtitle?: string
  back?: boolean
  action?: React.ReactNode
}) {
  const router = useRouter()
  return (
    <header className="mb-6 flex items-center gap-3">
      {back && (
        <button
          onClick={() => router.back()}
          aria-label="Go back"
          className="glass flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border text-foreground transition hover:bg-surface-light"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
      )}
      <div className="flex-1">
        <h1 className="text-balance text-2xl font-bold tracking-tight">{title}</h1>
        {subtitle && (
          <p className="text-sm text-muted-foreground">{subtitle}</p>
        )}
      </div>
      {action}
    </header>
  )
}
