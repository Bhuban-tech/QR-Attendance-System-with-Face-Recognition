'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, ScanLine, AlertCircle } from 'lucide-react';
import { useCamera } from '@/hooks/use-camera';

export default function ScanPage() {
  const router = useRouter();
  const { videoRef, active, error } = useCamera();
  const [scanned, setScanned] = useState(false);

  // Simulate QR detection after the camera is active
  useEffect(() => {
    if (!active || scanned) return;
    const id = setTimeout(() => {
      setScanned(true);
      // Simulate capturing the backend's 24-byte hex token or a generic scanned token
      const dummyToken = 'd3f6a2b8e9c0f1a2b3c4d5e6';
      setTimeout(() => router.push(`/selfie?qr=${dummyToken}`), 1100);
    }, 2600);
    return () => clearTimeout(id);
  }, [active, scanned, router]);

  return (
    <div className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden bg-black px-4">
      {/* Camera feed */}
      <video
        ref={videoRef}
        muted
        playsInline
        className="absolute inset-0 h-full w-full -scale-x-100 object-cover opacity-80"
      />
      <div className="absolute inset-0 bg-black/40" />

      <button
        onClick={() => router.push('/dashboard')}
        aria-label="Cancel scan"
        className="glass absolute right-4 top-4 z-20 flex h-11 w-11 items-center justify-center rounded-xl border border-border text-white"
      >
        <X className="h-5 w-5" />
      </button>

      <div className="relative z-10 flex flex-col items-center text-center">
        <h1 className="mb-2 text-xl font-bold text-white">Scan Session QR</h1>
        <p className="mb-8 text-sm text-white/70">
          Point your camera at the QR code on screen
        </p>

        {/* Scan frame */}
        <div className="relative h-64 w-64">
          {['top-0 left-0 border-t-4 border-l-4', 'top-0 right-0 border-t-4 border-r-4', 'bottom-0 left-0 border-b-4 border-l-4', 'bottom-0 right-0 border-b-4 border-r-4'].map(
            (pos) => (
              <span
                key={pos}
                className={`absolute h-10 w-10 rounded-md border-primary ${pos}`}
              />
            )
          )}

          {!scanned && active && (
            <motion.span
              className="gradient-primary absolute inset-x-2 h-0.5 rounded-full shadow-[0_0_12px_#8b5cf6]"
              animate={{ top: ['8%', '92%', '8%'] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
            />
          )}

          <AnimatePresence>
            {scanned && (
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="absolute inset-0 flex items-center justify-center rounded-2xl bg-success/20 backdrop-blur-sm"
              >
                <CheckCircle2 className="h-20 w-20 text-success" />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="mt-8 flex items-center gap-2 text-sm text-white/80">
          {error ? (
            <>
              <AlertCircle className="h-4 w-4 text-warning" />
              <span>Camera unavailable — simulating scan…</span>
            </>
          ) : scanned ? (
            <span className="font-medium text-success">QR verified! Redirecting…</span>
          ) : (
            <>
              <ScanLine className="h-4 w-4 animate-pulse text-primary" />
              <span>Searching for QR code…</span>
            </>
          )}
        </div>
      </div>

      {/* Fallback simulate when camera fails */}
      <FallbackTrigger error={!!error} scanned={scanned} onScan={() => {
        if (!scanned) {
          setScanned(true);
          const dummyToken = 'd3f6a2b8e9c0f1a2b3c4d5e6';
          setTimeout(() => router.push(`/selfie?qr=${dummyToken}`), 1100);
        }
      }} />
    </div>
  );
}

function FallbackTrigger({ error, scanned, onScan }) {
  useEffect(() => {
    if (!error || scanned) return;
    const id = setTimeout(onScan, 2600);
    return () => clearTimeout(id);
  }, [error, scanned, onScan]);
  return null;
}
