'use client'

import { useRef, useState, type ReactNode } from 'react'
import { cn } from '@/lib/utils'

/**
 * Card that tilts in 3D toward the cursor and lifts slightly on hover.
 */
export function TiltCard({
  children,
  className,
  max = 8,
}: {
  children: ReactNode
  className?: string
  max?: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [transform, setTransform] = useState('')

  function onMove(e: React.MouseEvent) {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    setTransform(
      `perspective(900px) rotateY(${px * max}deg) rotateX(${-py * max}deg) translateZ(6px)`,
    )
  }

  function reset() {
    setTransform('perspective(900px) rotateY(0deg) rotateX(0deg) translateZ(0)')
  }

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={reset}
      style={{ transform, transition: 'transform 0.18s ease-out' }}
      className={cn('will-change-transform', className)}
    >
      {children}
    </div>
  )
}
