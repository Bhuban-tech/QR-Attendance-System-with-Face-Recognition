'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { User, Camera, CheckCircle2, ArrowRight, ArrowLeft } from 'lucide-react'
import { Container } from '@/components/layout/container'
import { PageHeader } from '@/components/layout/page-header'
import { useCamera } from '@/hooks/use-camera'
import { Spinner } from '@/components/ui/spinner'
import { cn } from '@/lib/utils'

const ANGLES = ['Look straight', 'Turn left', 'Turn right', 'Tilt up']
const STEPS = ['Details', 'Capture', 'Done']

export default function EnrollPage() {
  const router = useRouter()
  const [step, setStep] = useState(0)
  const [name, setName] = useState('')
  const [rollNo, setRollNo] = useState('')
  const [captured, setCaptured] = useState(0)
  const [busy, setBusy] = useState(false)

  function nextCapture() {
    if (captured >= ANGLES.length) return
    setBusy(true)
    setTimeout(() => {
      setCaptured((c) => c + 1)
      setBusy(false)
    }, 900)
  }

  return (
    <Container>
      <PageHeader title="Enroll Face" subtitle="Register a new student" back={false} />

      {/* Stepper */}
      <div className="mb-6 flex items-center justify-center gap-2">
        {STEPS.map((label, i) => (
          <div key={label} className="flex items-center gap-2">
            <div
              className={cn(
                'flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold transition',
                i <= step ? 'gradient-primary text-white' : 'bg-surface-light text-muted-foreground',
              )}
            >
              {i + 1}
            </div>
            {i < STEPS.length - 1 && (
              <span className={cn('h-0.5 w-8 rounded', i < step ? 'bg-primary' : 'bg-surface-light')} />
            )}
          </div>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {step === 0 && (
          <StepWrap key="details">
            <div className="glass flex flex-col gap-4 rounded-2xl border border-border p-6">
              <Field icon={User} placeholder="Student full name" value={name} onChange={setName} />
              <Field icon={User} placeholder="Roll number (e.g. CS21001)" value={rollNo} onChange={setRollNo} />
              <button
                disabled={name.trim().length < 2 || rollNo.trim().length < 3}
                onClick={() => setStep(1)}
                className="gradient-primary mt-2 flex items-center justify-center gap-2 rounded-xl py-3 font-semibold text-white disabled:opacity-50"
              >
                Continue <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </StepWrap>
        )}

        {step === 1 && (
          <StepWrap key="capture">
            <div className="glass flex flex-col items-center gap-5 rounded-2xl border border-border p-6">
              <CameraCircle busy={busy} done={captured >= ANGLES.length} />
              <p className="text-sm text-muted-foreground">
                {captured >= ANGLES.length
                  ? 'All angles captured!'
                  : ANGLES[captured]}
              </p>
              <div className="flex gap-2">
                {ANGLES.map((_, i) => (
                  <span
                    key={i}
                    className={cn(
                      'h-2 w-8 rounded-full transition',
                      i < captured ? 'gradient-primary' : 'bg-surface-light',
                    )}
                  />
                ))}
              </div>

              {captured < ANGLES.length ? (
                <button
                  onClick={nextCapture}
                  disabled={busy}
                  className="gradient-primary flex items-center gap-2 rounded-xl px-6 py-3 font-semibold text-white disabled:opacity-60"
                >
                  {busy ? <Spinner className="border-white/30 border-t-white" /> : <Camera className="h-4 w-4" />}
                  Capture {captured + 1}/{ANGLES.length}
                </button>
              ) : (
                <button
                  onClick={() => setStep(2)}
                  className="gradient-primary flex items-center gap-2 rounded-xl px-6 py-3 font-semibold text-white"
                >
                  Finish <ArrowRight className="h-4 w-4" />
                </button>
              )}
              <button
                onClick={() => setStep(0)}
                className="flex items-center gap-1 text-sm text-muted-foreground"
              >
                <ArrowLeft className="h-4 w-4" /> Back
              </button>
            </div>
          </StepWrap>
        )}

        {step === 2 && (
          <StepWrap key="done">
            <div className="glass flex flex-col items-center gap-4 rounded-2xl border border-border p-8 text-center">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                className="flex h-20 w-20 items-center justify-center rounded-full bg-success/15"
              >
                <CheckCircle2 className="h-12 w-12 text-success" />
              </motion.div>
              <h2 className="text-xl font-bold">Enrollment Complete</h2>
              <p className="text-sm text-muted-foreground">
                <span className="font-medium text-foreground capitalize">{name}</span> ({rollNo}) can
                now check in with face verification.
              </p>
              <button
                onClick={() => router.push('/dashboard')}
                className="gradient-primary mt-2 w-full rounded-xl py-3 font-semibold text-white"
              >
                Back to Dashboard
              </button>
            </div>
          </StepWrap>
        )}
      </AnimatePresence>
    </Container>
  )
}

function StepWrap({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.25 }}
    >
      {children}
    </motion.div>
  )
}

function CameraCircle({ busy, done }: { busy: boolean; done: boolean }) {
  const { videoRef, active } = useCamera()
  return (
    <div className="relative h-56 w-56">
      <div className="absolute inset-0 overflow-hidden rounded-full border-4 border-primary shadow-[0_0_30px_rgba(139,92,246,0.4)]">
        <video ref={videoRef} muted playsInline className="h-full w-full -scale-x-100 object-cover" />
        {!active && (
          <div className="absolute inset-0 flex items-center justify-center bg-surface text-muted-foreground">
            <Camera className="h-10 w-10" />
          </div>
        )}
        {done && (
          <div className="absolute inset-0 flex items-center justify-center bg-success/25 backdrop-blur-sm">
            <CheckCircle2 className="h-16 w-16 text-success" />
          </div>
        )}
      </div>
      {busy && (
        <motion.span
          className="absolute -inset-1 rounded-full border-2 border-dashed border-primary"
          animate={{ rotate: 360 }}
          transition={{ duration: 1.2, repeat: Infinity, ease: 'linear' }}
        />
      )}
    </div>
  )
}

function Field({
  icon: Icon,
  placeholder,
  value,
  onChange,
}: {
  icon: typeof User
  placeholder: string
  value: string
  onChange: (v: string) => void
}) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-border bg-surface-light px-4 py-3 transition focus-within:border-primary">
      <Icon className="h-5 w-5 shrink-0 text-muted-foreground" />
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
      />
    </div>
  )
}
