'use client'

import { useEffect, useRef, useState } from 'react'
import { animate } from 'framer-motion'

/**
 * Animates a number counting up to `value` with easing when it mounts
 * or when the value changes.
 */
export function CounterAnimation({
  value,
  duration = 1.1,
  className,
}) {
  const [display, setDisplay] = useState(0)
  const prev = useRef(0)

  useEffect(() => {
    const controls = animate(prev.current, value, {
      duration,
      ease: 'easeOut',
      onUpdate: (v) => setDisplay(v),
    })

    prev.current = value

    return () => controls.stop()
  }, [value, duration])

  return <span className={className}>{Math.round(display)}</span>
}