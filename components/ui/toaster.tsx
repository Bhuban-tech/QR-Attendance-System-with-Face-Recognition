'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react'
import { useToastStore } from '@/stores/toast-store'
import { cn } from '@/lib/utils'

const config = {
  success: { icon: CheckCircle2, color: 'text-success', bar: 'bg-success' },
  error: { icon: AlertCircle, color: 'text-error', bar: 'bg-error' },
  info: { icon: Info, color: 'text-primary', bar: 'bg-primary' },
}

export function Toaster() {
  const { toasts, dismiss } = useToastStore()

  return (
    <div className="pointer-events-none fixed inset-x-0 top-4 z-[100] flex flex-col items-center gap-2 px-4">
      <AnimatePresence>
        {toasts.map((t) => {
          const c = config[t.type]
          const Icon = c.icon
          return (
            <motion.div
              key={t.id}
              layout
              initial={{ opacity: 0, y: -30, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.9 }}
              transition={{ type: 'spring', stiffness: 350, damping: 28 }}
              className="glass pointer-events-auto relative flex w-full max-w-sm items-center gap-3 overflow-hidden rounded-xl border border-border px-4 py-3 shadow-xl shadow-black/40"
            >
              <Icon className={cn('h-5 w-5 shrink-0', c.color)} />
              <p className="flex-1 text-sm font-medium">{t.message}</p>
              <button
                onClick={() => dismiss(t.id)}
                aria-label="Dismiss notification"
                className="text-muted-foreground transition hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
              <motion.span
                initial={{ scaleX: 1 }}
                animate={{ scaleX: 0 }}
                transition={{ duration: 3.2, ease: 'linear' }}
                className={cn('absolute inset-x-0 bottom-0 h-0.5 origin-left', c.bar)}
              />
            </motion.div>
          )
        })}
      </AnimatePresence>
    </div>
  )
}
