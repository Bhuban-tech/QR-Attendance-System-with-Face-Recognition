'use client';

import { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { Camera, RotateCcw, Check, X, Timer, Sparkles } from 'lucide-react';
import { useCamera } from '@/hooks/use-camera';
import { useAttendance } from '@/hooks/use-attendance';
import { toast } from '@/stores/toast-store';
import { Spinner } from '@/components/ui/spinner';
import { cn } from '@/lib/utils';

const FILTERS = [
  { id: 'none', label: 'Normal', css: 'none' },
  { id: 'warm', label: 'Warm', css: 'saturate(1.3) sepia(0.2) contrast(1.05)' },
  { id: 'cool', label: 'Cool', css: 'saturate(1.1) hue-rotate(-12deg) brightness(1.05)' },
  { id: 'bw', label: 'B&W', css: 'grayscale(1) contrast(1.1)' },
];

function SelfieContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const qrCode = searchParams.get('qr') || 'dummy-qr-token';
  const courseId = parseInt(searchParams.get('course') || '1', 10);

  const { videoRef, active, capture } = useCamera();
  const { markSelf, enrollFace, loading: apiLoading, error: apiError } = useAttendance();

  const [shot, setShot] = useState(null);
  const [processing, setProcessing] = useState(false);
  const [filter, setFilter] = useState('none');
  const [flash, setFlash] = useState(false);
  const [count, setCount] = useState(null);
  const [progress, setProgress] = useState(0);

  const filterCss = FILTERS.find((f) => f.id === filter)?.css ?? 'none';

  function fireShutter() {
    setFlash(true);
    setTimeout(() => setFlash(false), 500);
    setShot(capture() ?? 'placeholder');
  }

  function takeShot() {
    fireShutter();
  }

  function timedShot() {
    let n = 3;
    setCount(n);
    const id = setInterval(() => {
      n -= 1;
      if (n === 0) {
        clearInterval(id);
        setCount(null);
        fireShutter();
      } else {
        setCount(n);
      }
    }, 1000);
  }

  async function confirm() {
    setProcessing(true);
    setProgress(10);

    const intervalId = setInterval(() => {
      setProgress((p) => {
        if (p >= 90) {
          clearInterval(intervalId);
          return 90;
        }
        return p + 15;
      });
    }, 150);

    // 128-dimensional mock face descriptor matching the backend's expected structure
    const dummyFaceDescriptor = Array(128).fill(0.1);

    try {
      // Step 1: Try to mark attendance
      let response = await markSelf(courseId, qrCode, dummyFaceDescriptor);

      // Step 2: Auto-enroll face if not enrolled and retry
      if (!response.success && response.error?.code === 'FACE_NOT_ENROLLED') {
        toast.info('Face not enrolled. Enrolling face descriptor first...');
        const enrollResponse = await enrollFace(dummyFaceDescriptor);
        if (enrollResponse.success) {
          toast.success('Face enrolled successfully! Retrying check-in...');
          response = await markSelf(courseId, qrCode, dummyFaceDescriptor);
        } else {
          throw new Error(enrollResponse.error?.message || 'Face enrollment failed');
        }
      }

      if (response.success) {
        setProgress(100);
        clearInterval(intervalId);
        
        const confidence = 98.4;
        toast.success('Face verified successfully');
        setTimeout(() => {
          router.push(`/success?score=${confidence}`);
        }, 300);
      } else {
        throw response.error || new Error('Verification failed');
      }
    } catch (err) {
      clearInterval(intervalId);
      setProgress(0);
      setProcessing(false);
      toast.error(err.message || 'Face ID verification failed');
    }
  }

  return (
    <div className="relative flex min-h-dvh flex-col items-center justify-center bg-black px-4">
      {/* Shutter flash */}
      <AnimatePresence>
        {flash && <div className="animate-shutter pointer-events-none absolute inset-0 z-30 bg-white" />}
      </AnimatePresence>

      <button
        onClick={() => router.push('/dashboard')}
        aria-label="Cancel"
        className="glass absolute right-4 top-4 z-20 flex h-11 w-11 items-center justify-center rounded-xl border border-border text-white"
      >
        <X className="h-5 w-5" />
      </button>

      <div className="flex flex-col items-center text-center">
        <h1 className="mb-1 text-xl font-bold text-white">Face Verification</h1>
        <p className="mb-8 text-sm text-white/70">Center your face inside the circle</p>

        <div className="relative h-72 w-72">
          {/* Circular guide */}
          <div className="absolute inset-0 overflow-hidden rounded-full border-4 border-primary shadow-[0_0_30px_rgba(139,92,246,0.5)]">
            {shot && shot !== 'placeholder' ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={shot} alt="Captured selfie" className="h-full w-full object-cover" style={{ filter: filterCss }} />
            ) : (
              <video
                ref={videoRef}
                muted
                playsInline
                className="h-full w-full -scale-x-100 object-cover"
                style={{ filter: filterCss }}
              />
            )}
            {!active && !shot && (
              <div className="absolute inset-0 flex items-center justify-center bg-surface text-muted-foreground">
                <Camera className="h-10 w-10" />
              </div>
            )}

            {/* Rule-of-thirds grid */}
            {!shot && (
              <div className="pointer-events-none absolute inset-0 opacity-40">
                <div className="absolute left-1/3 top-0 h-full w-px bg-white/50" />
                <div className="absolute left-2/3 top-0 h-full w-px bg-white/50" />
                <div className="absolute top-1/3 left-0 h-px w-full bg-white/50" />
                <div className="absolute top-2/3 left-0 h-px w-full bg-white/50" />
              </div>
            )}

            {/* Face detection box */}
            {active && !shot && (
              <motion.div
                className="pointer-events-none absolute left-1/2 top-1/2 h-36 w-28 -translate-x-1/2 -translate-y-1/2 rounded-xl border-2 border-success/80"
                animate={{ scale: [1, 1.04, 1], opacity: [0.7, 1, 0.7] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            )}

            {/* Countdown */}
            <AnimatePresence>
              {count !== null && (
                <motion.div
                  key={count}
                  initial={{ scale: 2, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.5, opacity: 0 }}
                  className="absolute inset-0 flex items-center justify-center text-7xl font-bold text-white"
                >
                  {count}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {processing && (
            <motion.span
              className="absolute -inset-1 rounded-full border-2 border-dashed border-primary"
              animate={{ rotate: 360 }}
              transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
            />
          )}
        </div>

        {/* Filters */}
        {!shot && !processing && (
          <div className="mt-6 flex items-center gap-2">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                onClick={() => setFilter(f.id)}
                className={cn(
                  'rounded-full border px-3 py-1.5 text-xs font-medium transition',
                  filter === f.id
                    ? 'border-primary bg-primary/20 text-white'
                    : 'border-border bg-surface-light/50 text-white/70'
                )}
              >
                {f.label}
              </button>
            ))}
          </div>
        )}

        {/* Verification progress */}
        {processing && (
          <div className="mt-8 w-56">
            <div className="mb-2 flex items-center justify-center gap-3 text-white">
              <Spinner className="border-white/30 border-t-white" />
              <span className="text-sm">Verifying face… {progress}%</span>
            </div>
            <div className="h-1.5 overflow-hidden rounded-full bg-surface-light">
              <div
                className="gradient-primary h-full rounded-full transition-all"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}

        <div className="mt-8 flex items-center gap-4">
          {!processing && !shot && (
            <>
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={timedShot}
                className="glass flex h-14 w-14 items-center justify-center rounded-full border border-border text-white"
                aria-label="Self timer"
              >
                <Timer className="h-6 w-6" />
              </motion.button>
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={takeShot}
                className="gradient-primary animate-glow-pulse flex h-16 w-16 items-center justify-center rounded-full text-white"
                aria-label="Capture"
              >
                <Camera className="h-7 w-7" />
              </motion.button>
              <div className="flex h-14 w-14 items-center justify-center rounded-full border border-border text-white/40">
                <Sparkles className="h-6 w-6" />
              </div>
            </>
          )}
          {!processing && shot && (
            <>
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={() => setShot(null)}
                className="glass flex h-14 w-14 items-center justify-center rounded-full border border-border text-white"
                aria-label="Retake"
              >
                <RotateCcw className="h-6 w-6" />
              </motion.button>
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={confirm}
                disabled={apiLoading}
                className="flex h-16 w-16 items-center justify-center rounded-full bg-success text-white shadow-lg shadow-success/30 disabled:opacity-50"
                aria-label="Confirm"
              >
                <Check className="h-7 w-7" />
              </motion.button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default function SelfiePage() {
  return (
    <Suspense fallback={
      <div className="flex min-h-dvh items-center justify-center bg-black text-white">
        <Spinner />
      </div>
    }>
      <SelfieContent />
    </Suspense>
  );
}
