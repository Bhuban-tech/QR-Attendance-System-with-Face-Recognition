'use client';

import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Users, Clock, UserX, TrendingUp, Play, Square } from 'lucide-react';
import { useSession } from '@/hooks/use-session';
import { useAuth } from '@/hooks/use-auth';
import { toast } from '@/stores/toast-store';
import { formatDate, percent } from '@/lib/formatters';
import { Container } from '@/components/layout/container';
import { StatsCard } from '@/components/ui/stats-card';
import { Dot } from '@/components/ui/dot';
import { Avatar } from '@/components/ui/avatar';
import { QRCodeDisplay } from '@/components/features/qr-code-display';
import { AttendanceTable } from '@/components/features/attendance-table';

export default function DashboardPage() {
  const {
    sessionActive,
    startSession,
    endSession,
    students,
    counts,
    loading: sessionLoading,
    fetchAttendance,
  } = useSession();

  const { user } = useAuth();
  const [today] = useState(() => formatDate(new Date()));
  
  const c = counts;
  const pct = percent(c.present + c.late, c.total);
  const name = user?.full_name || user?.name || 'Professor';

  const greeting = (() => {
    const h = new Date().getHours();
    if (h < 12) return 'Good morning';
    if (h < 18) return 'Good afternoon';
    return 'Good evening';
  })();

  // Poll for attendance updates if session is active
  useEffect(() => {
    if (!sessionActive) return;

    // Fetch immediately
    fetchAttendance();

    // Set up polling interval (every 5 seconds)
    const intervalId = setInterval(() => {
      fetchAttendance();
    }, 5000);

    return () => clearInterval(intervalId);
  }, [sessionActive, fetchAttendance]);

  const handleStartSession = async () => {
    // Starts an attendance session for Course ID 1, Room ID 1 as defaults
    try {
      await startSession(1, 1);
    } catch (err) {
      toast.error('Failed to start attendance session');
    }
  };

  const handleEndSession = async () => {
    try {
      await endSession();
    } catch (err) {
      toast.error('Failed to end attendance session');
    }
  };

  return (
    <Container>
      <header className="mb-6 flex items-center justify-between gap-3">
        <div>
          <p className="text-sm text-muted-foreground">{today}</p>
          <h1 className="text-balance text-2xl font-bold tracking-tight">
            {greeting}, <span className="text-gradient capitalize">{name}</span>
            <motion.span
              className="ml-1 inline-block origin-bottom"
              animate={{ rotate: [0, 18, -8, 18, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, repeatDelay: 2.5 }}
            >
              👋
            </motion.span>
          </h1>
        </div>
        <Avatar name={name} size="md" />
      </header>

      {/* Session control */}
      <div className="glass mb-6 rounded-2xl border border-border p-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-semibold">Data Structures · CS201</h2>
              {sessionActive && <Dot color="success" label="Live" />}
            </div>
            <p className="text-sm text-muted-foreground">
              {sessionActive ? (
                <span className="inline-flex items-center gap-1.5">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
                  </span>
                  {c.present + c.late} students checked in
                </span>
              ) : (
                'No active session'
              )}
            </p>
          </div>
          {sessionActive ? (
            <motion.button
              whileTap={{ scale: 0.97 }}
              onClick={handleEndSession}
              disabled={sessionLoading}
              className="flex items-center justify-center gap-2 rounded-xl bg-error/15 px-5 py-3 font-semibold text-error transition hover:bg-error/25 disabled:opacity-50"
            >
              <Square className="h-4 w-4" /> End Session
            </motion.button>
          ) : (
            <motion.button
              whileTap={{ scale: 0.97 }}
              onClick={handleStartSession}
              disabled={sessionLoading}
              className="gradient-primary animate-glow-pulse flex items-center justify-center gap-2 rounded-xl px-5 py-3 font-semibold text-white transition disabled:opacity-50"
            >
              <Play className="h-4 w-4" /> Start Session
            </motion.button>
          )}
        </div>

        <AnimatePresence>
          {sessionActive && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <div className="mt-6 flex justify-center border-t border-border pt-6">
                <QRCodeDisplay />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Stats */}
      <div className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatsCard label="Present" value={c.present} icon={Users} accent="success" trend={6} spark={[34, 38, 36, 41, c.present]} />
        <StatsCard label="Late" value={c.late} icon={Clock} accent="warning" trend={-2} spark={[6, 4, 5, 3, c.late]} />
        <StatsCard label="Absent" value={c.absent} icon={UserX} accent="error" trend={-4} spark={[5, 3, 4, 2, c.absent]} />
        <StatsCard label="Attendance" value={pct} suffix="%" icon={TrendingUp} accent="primary" trend={3} spark={[88, 90, 89, 92, pct]} />
      </div>

      <AttendanceTable students={students} />
    </Container>
  );
}
