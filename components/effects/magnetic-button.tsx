'use client'

import { motion } from 'framer-motion'
import { useRef, useState } from 'react'
import { cn } from '@/lib/utils'

/**
 * Button that magnetically follows the cursor and emits a click ripple.
 */
export function MagneticButton({
  children,
  className,
  onClick,
  type = 'button',
  disabled,
}) {
  const ref = useRef(null)
  const [pos, setPos] = useState({ x: 0, y: 0 })

  function onMove(e) {
    const el = ref.current
    if (!el) return

    const rect = el.getBoundingClientRect()
    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2

    setPos({ x: x * 0.25, y: y * 0.25 })
  }

  function addRipple(e) {
    const el = ref.current
    if (!el) return

    const rect = el.getBoundingClientRect()
    const span = document.createElement('span')
    const size = Math.max(rect.width, rect.height)

    span.className = 'ripple-span'
    span.style.width = span.style.height = `${size}px`
    span.style.left = `${e.clientX - rect.left - size / 2}px`
    span.style.top = `${e.clientY - rect.top - size / 2}px`

    el.appendChild(span)

    setTimeout(() => span.remove(), 600)
  }

  return (
    <motion.button
      ref={ref}
      type={type}
      disabled={disabled}
      onMouseMove={onMove}
      onMouseLeave={() => setPos({ x: 0, y: 0 })}
      onClick={(e) => {
        addRipple(e)
        onClick?.()
      }}
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className={cn('relative overflow-hidden', className)}
    >
      {children}
    </motion.button>
  )
}