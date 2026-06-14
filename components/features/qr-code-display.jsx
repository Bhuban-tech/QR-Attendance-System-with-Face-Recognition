'use client';

import { QRCodeSVG } from 'qrcode.react';
import { motion } from 'framer-motion';
import { RefreshCw } from 'lucide-react';
import { useCountdown } from '@/hooks/use-countdown';
import { useAttendanceStore } from '@/stores/attendance-store';

export function QRCodeDisplay() {
  const { qrToken, refreshToken } = useAttendanceStore();
  const remaining = useCountdown(30, refreshToken);

  return (
    <div className="flex flex-col items-center gap-4">
      <motion.div
        animate={{ scale: [1, 1.025, 1] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        className="relative"
      >
        <motion.div
          key={qrToken}
          initial={{ opacity: 0, scale: 0.9, rotate: -3 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.4 }}
          className="animate-glow-pulse rounded-2xl bg-white p-4"
        >
          <QRCodeSVG
            value={qrToken}
            size={180}
            level="H"
            fgColor="#0f0f1a"
            bgColor="#ffffff"
          />
        </motion.div>
      </motion.div>
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <motion.span
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
        >
          <RefreshCw className="h-4 w-4 text-primary" />
        </motion.span>
        <span>
          Refreshing in <span className="font-semibold text-primary">{remaining}s</span>
        </span>
      </div>
      <code className="rounded-lg bg-surface-light px-3 py-1 text-xs text-muted-foreground break-all select-all">
        {qrToken}
      </code>
    </div>
  );
}
