'use client'

import { Suspense, useEffect, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { motion } from 'framer-motion'
import { CheckCircle2, Clock, ScanFace } from 'lucide-react'
import { formatTime } from '@/lib/formatters'
import { ConfettiEffect } from '@/components/features/confetti-effect'

function SuccessContent() {
  const router = useRouter()
  const params = useSearchParams()
  const score = params.get('score') ?? '98.7'
  const [time] = useState(() => formatTime(new Date()))
  const [count, setCount] = useState(5)

  useEffect(() => {
    const tick = setInterval(() => setCount((c) => Math.max(0, c - 1)), 1000)
    const redirect = setTimeout(() => router.push('/dashboard'), 5000)
    return () => {
      clearInterval(tick)
      clearTimeout(redirect)
    }
  }, [router])

  return (
    <div className="relative flex min-h-dvh items-center justify-center px-4">
      <ConfettiEffect />
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass w-full max-w-sm rounded-3xl border border-border p-8 text-center shadow-2xl shadow-black/40"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 260, damping: 18, delay: 0.15 }}
          className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-success/15"
        >
          <CheckCircle2 className="h-12 w-12 text-success" />
        </motion.div>

        <h1 className="text-2xl font-bold">Attendance Marked!</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          You&apos;ve been successfully checked in.
        </p>

        <div className="mt-6 flex flex-col gap-3">
          <div className="flex items-center justify-between rounded-xl bg-surface-light px-4 py-3">
            <span className="flex items-center gap-2 text-sm text-muted-foreground">
              <ScanFace className="h-4 w-4 text-primary" /> Face Match
            </span>
            <span className="font-semibold text-success">{score}%</span>
          </div>
          <div className="flex items-center justify-between rounded-xl bg-surface-light px-4 py-3">
            <span className="flex items-center gap-2 text-sm text-muted-foreground">
              <Clock className="h-4 w-4 text-primary" /> Time
            </span>
            <span className="font-semibold">{time}</span>
          </div>
        </div>

        <button
          onClick={() => router.push('/dashboard')}
          className="gradient-primary mt-6 w-full rounded-xl py-3 font-semibold text-white"
        >
          Back to Dashboard
        </button>
        <p className="mt-3 text-xs text-muted-foreground">
          Redirecting in {count}s…
        </p>
      </motion.div>
    </div>
  )
}

export default function SuccessPage() {
  return (
    <Suspense fallback={null}>
      <SuccessContent />
    </Suspense>
  )
}
