'use client'

import { motion } from 'framer-motion'
import { ParticleBackground } from '@/components/effects/particle-background'

export function GradientBackground({ particles = false }: { particles?: boolean }) {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-background">
      {/* Morphing blobs */}
      <div className="animate-float-bg absolute -left-24 -top-24 h-96 w-96 rounded-full bg-primary/25 blur-3xl" />
      <div
        className="animate-float-bg absolute -right-32 top-1/3 h-96 w-96 rounded-full bg-secondary/20 blur-3xl"
        style={{ animationDelay: '4s' }}
      />
      <div
        className="animate-float-bg absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-primary/15 blur-3xl"
        style={{ animationDelay: '8s' }}
      />
      {/* Subtle texture grid */}
      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)',
          backgroundSize: '44px 44px',
        }}
      />
      {particles && <ParticleBackground />}
    </div>
  )
}

export function PageTransition({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98, y: 8 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  )
}
