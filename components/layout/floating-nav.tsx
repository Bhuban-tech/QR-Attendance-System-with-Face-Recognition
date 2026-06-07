'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion } from 'framer-motion'
import { Home, ScanLine, QrCode, History, BarChart3, Settings } from 'lucide-react'
import { cn } from '@/lib/utils'

const ITEMS = [
  { href: '/dashboard', label: 'Home', icon: Home },
  { href: '/scan', label: 'Scan', icon: ScanLine },
  { href: '/enroll', label: 'Enroll', icon: QrCode },
  { href: '/history', label: 'History', icon: History },
  { href: '/analytics', label: 'Stats', icon: BarChart3 },
  { href: '/settings', label: 'Profile', icon: Settings },
]

export function FloatingNav() {
  const pathname = usePathname()
  return (
    <nav className="fixed inset-x-0 bottom-4 z-50 flex justify-center px-4">
      <div className="glass flex items-center gap-1 rounded-2xl border border-border p-1.5 shadow-2xl shadow-black/40">
        {ITEMS.map(({ href, label, icon: Icon }) => {
          const active = pathname === href
          return (
            <Link
              key={href}
              href={href}
              aria-label={label}
              aria-current={active ? 'page' : undefined}
              className="relative flex flex-col items-center rounded-xl px-3 py-2 sm:px-4"
            >
              {active && (
                <motion.span
                  layoutId="nav-active"
                  className="gradient-primary absolute inset-0 rounded-xl"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
              <Icon
                className={cn(
                  'relative h-5 w-5 transition-colors',
                  active ? 'text-white' : 'text-muted-foreground',
                )}
              />
              <span
                className={cn(
                  'relative mt-0.5 text-[10px] font-medium',
                  active ? 'text-white' : 'text-muted-foreground',
                )}
              >
                {label}
              </span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
