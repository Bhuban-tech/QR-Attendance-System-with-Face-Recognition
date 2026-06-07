'use client'

import { useEffect, useState } from 'react'

/**
 * Cycles through phrases, typing and deleting each one.
 */
export function TypewriterText({
  phrases,
  className,
  typeSpeed = 60,
  deleteSpeed = 35,
  pause = 1600,
}: {
  phrases: string[]
  className?: string
  typeSpeed?: number
  deleteSpeed?: number
  pause?: number
}) {
  const [text, setText] = useState('')
  const [index, setIndex] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = phrases[index % phrases.length]
    let delay = deleting ? deleteSpeed : typeSpeed

    if (!deleting && text === current) {
      delay = pause
      const t = setTimeout(() => setDeleting(true), delay)
      return () => clearTimeout(t)
    }
    if (deleting && text === '') {
      setDeleting(false)
      setIndex((i) => i + 1)
      return
    }

    const t = setTimeout(() => {
      setText((prev) =>
        deleting ? current.slice(0, prev.length - 1) : current.slice(0, prev.length + 1),
      )
    }, delay)
    return () => clearTimeout(t)
  }, [text, deleting, index, phrases, typeSpeed, deleteSpeed, pause])

  return (
    <span className={className}>
      {text}
      <span className="ml-0.5 inline-block w-0.5 animate-pulse bg-primary align-middle" style={{ height: '1em' }} />
    </span>
  )
}
