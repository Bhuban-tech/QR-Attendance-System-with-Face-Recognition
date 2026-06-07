'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { ScanLine, Mail, Lock, User, ArrowRight, Fingerprint } from 'lucide-react'
import { useAuthStore } from '@/stores/auth-store'
import { isValidEmail } from '@/lib/formatters'
import { toast } from '@/stores/toast-store'
import { GradientBackground } from '@/components/layout/gradient-background'
import { Spinner } from '@/components/ui/spinner'
import { TiltCard } from '@/components/effects/tilt-card'
import { MagneticButton } from '@/components/effects/magnetic-button'
import { TypewriterText } from '@/components/effects/typewriter-text'

export default function LoginPage() {
  const router = useRouter()
  const { login, signup } = useAuthStore()
  const [mode, setMode] = useState<'login' | 'signup'>('login')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [bioLoading, setBioLoading] = useState(false)
  const [error, setError] = useState('')
  const [shake, setShake] = useState(false)

  function fail(msg: string) {
    setError(msg)
    setShake(true)
    setTimeout(() => setShake(false), 500)
  }

  function submit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    if (!isValidEmail(email)) return fail('Please enter a valid email address')
    if (password.length < 4) return fail('Password must be at least 4 characters')
    if (mode === 'signup' && name.trim().length < 2) return fail('Please enter your name')

    setLoading(true)
    setTimeout(() => {
      if (mode === 'login') login(email, password)
      else signup(name, email, password)
      toast.success(mode === 'login' ? 'Welcome back!' : 'Account created!')
      router.push('/dashboard')
    }, 900)
  }

  function biometric() {
    setBioLoading(true)
    setTimeout(() => {
      login('prof@scanin.app', 'biometric')
      toast.success('Authenticated with Face ID')
      router.push('/dashboard')
    }, 1400)
  }

  return (
    <div className="relative flex min-h-dvh items-center justify-center px-4 py-10">
      <GradientBackground particles />
      <TiltCard max={6} className="w-full max-w-md">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className={`glass gradient-border w-full rounded-3xl border border-border p-8 shadow-2xl shadow-black/40 ${shake ? 'animate-shake' : ''}`}
        >
          <div className="mb-8 flex flex-col items-center text-center">
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="gradient-primary animate-glow-pulse mb-4 flex h-16 w-16 items-center justify-center rounded-2xl"
            >
              <ScanLine className="h-8 w-8 text-white" />
            </motion.div>
            <h1 className="text-3xl font-bold">
              <span className="text-gradient">ScanIn</span>
            </h1>
            <p className="mt-2 h-5 text-sm text-muted-foreground">
              <TypewriterText
                phrases={[
                  'Smart QR attendance.',
                  'Face verified check-ins.',
                  'Real-time class insights.',
                ]}
              />
            </p>
          </div>

          <div className="mb-6 grid grid-cols-2 rounded-xl bg-surface-light p-1">
            {(['login', 'signup'] as const).map((m) => (
              <button
                key={m}
                onClick={() => {
                  setMode(m)
                  setError('')
                }}
                className="relative rounded-lg py-2 text-sm font-medium capitalize"
              >
                {mode === m && (
                  <motion.span
                    layoutId="auth-tab"
                    className="gradient-primary absolute inset-0 rounded-lg"
                    transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                  />
                )}
                <span className={mode === m ? 'relative text-white' : 'relative text-muted-foreground'}>
                  {m === 'login' ? 'Login' : 'Sign Up'}
                </span>
              </button>
            ))}
          </div>

          <form onSubmit={submit} className="flex flex-col gap-4">
            <AnimatePresence mode="popLayout">
              {mode === 'signup' && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden"
                >
                  <Field icon={User} label="Full name" value={name} onChange={setName} />
                </motion.div>
              )}
            </AnimatePresence>
            <Field icon={Mail} label="Email" type="email" value={email} onChange={setEmail} />
            <Field icon={Lock} label="Password" type="password" value={password} onChange={setPassword} />

            <AnimatePresence>
              {error && (
                <motion.p
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="text-sm text-error"
                >
                  {error}
                </motion.p>
              )}
            </AnimatePresence>

            <MagneticButton
              type="submit"
              disabled={loading}
              className="gradient-primary mt-2 flex w-full items-center justify-center gap-2 rounded-xl py-3 font-semibold text-white shadow-lg shadow-primary/25 transition hover:shadow-primary/40 disabled:opacity-70"
            >
              {loading ? (
                <Spinner className="h-5 w-5 border-white/40 border-t-white" />
              ) : (
                <>
                  {mode === 'login' ? 'Sign In' : 'Create Account'}
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </MagneticButton>
          </form>

          <div className="my-5 flex items-center gap-3 text-xs text-muted-foreground">
            <span className="h-px flex-1 bg-border" />
            or continue with
            <span className="h-px flex-1 bg-border" />
          </div>

          <button
            onClick={biometric}
            disabled={bioLoading}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-border bg-surface-light py-3 text-sm font-medium transition hover:border-primary disabled:opacity-70"
          >
            {bioLoading ? (
              <Spinner className="h-5 w-5" />
            ) : (
              <>
                <Fingerprint className="h-5 w-5 animate-pulse text-primary" />
                Face ID / Biometric
              </>
            )}
          </button>
        </motion.div>
      </TiltCard>
    </div>
  )
}

function Field({
  icon: Icon,
  label,
  type = 'text',
  value,
  onChange,
}: {
  icon: typeof Mail
  label: string
  type?: string
  value: string
  onChange: (v: string) => void
}) {
  const [focused, setFocused] = useState(false)
  const active = focused || value.length > 0
  return (
    <div
      className={`relative flex items-center gap-3 rounded-xl border bg-surface-light px-4 pb-2 pt-5 transition ${focused ? 'border-primary shadow-[0_0_0_3px_rgba(139,92,246,0.15)]' : 'border-border'}`}
    >
      <Icon className={`h-5 w-5 shrink-0 transition ${focused ? 'text-primary' : 'text-muted-foreground'}`} />
      <div className="relative flex-1">
        <label
          className={`pointer-events-none absolute left-0 origin-left text-muted-foreground transition-all ${active ? 'top-[-10px] text-xs text-primary' : 'top-0 text-sm'}`}
        >
          {label}
        </label>
        <input
          type={type}
          value={value}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          onChange={(e) => onChange(e.target.value)}
          className="w-full bg-transparent text-sm outline-none"
        />
      </div>
    </div>
  )
}
