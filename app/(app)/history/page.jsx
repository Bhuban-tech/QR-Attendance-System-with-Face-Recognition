'use client';

import { useMemo, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, Calendar, ChevronRight, Users } from 'lucide-react';
import { Container } from '@/components/layout/container';
import { PageHeader } from '@/components/layout/page-header';
import { useAttendance } from '@/hooks/use-attendance';
import { useAuth } from '@/hooks/use-auth';
import { formatShortDate } from '@/lib/formatters';
import { Spinner } from '@/components/ui/spinner';
import { toast } from '@/stores/toast-store';

export default function HistoryPage() {
  const { user } = useAuth();
  const { getMyAttendance, loading, error } = useAttendance();
  const [records, setRecords] = useState([]);
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [open, setOpen] = useState(null);

  useEffect(() => {
    async function loadHistory() {
      // If student, load actual attendance check-in logs from API
      if (user?.role === 'STUDENT') {
        const res = await getMyAttendance();
        if (res.success) {
          setRecords(res.records);
        }
      } else {
        // If teacher, we can default to showing empty or mock sessions since 
        // the backend only has routes for active sessions.
        setRecords([]);
      }
    }
    loadHistory();
  }, [user, getMyAttendance]);

  const filtered = useMemo(() => {
    return records.filter((r) => {
      const dateStr = r.attendance_date || new Date(r.marked_at).toISOString().split('T')[0];
      if (from && dateStr < from) return false;
      if (to && dateStr > to) return false;
      return true;
    });
  }, [records, from, to]);

  function exportCsv() {
    if (filtered.length === 0) {
      toast.error('No records to export');
      return;
    }
    const rows = [
      ['Course Code', 'Course Name', 'Date', 'Time Marked', 'Status'],
      ...filtered.map((r) => [
        r.course?.course_code || 'N/A',
        r.course?.course_name || 'N/A',
        r.attendance_date,
        new Date(r.marked_at).toLocaleTimeString(),
        r.status || 'PRESENT',
      ]),
    ];
    const csv = rows.map((r) => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'attendance-history.csv';
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <Container>
      <PageHeader
        title="History"
        subtitle={user?.role === 'STUDENT' ? 'Your attendance check-ins' : 'Class session logs'}
        back={false}
        action={
          <button
            onClick={exportCsv}
            disabled={filtered.length === 0}
            className="gradient-primary flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium text-white disabled:opacity-50"
          >
            <Download className="h-4 w-4" /> Export
          </button>
        }
      />

      <div className="glass mb-5 flex flex-col gap-3 rounded-2xl border border-border p-4 sm:flex-row sm:items-center">
        <Calendar className="hidden h-5 w-5 text-primary sm:block" />
        <DateField label="From" value={from} onChange={setFrom} />
        <DateField label="To" value={to} onChange={setTo} />
      </div>

      {loading ? (
        <div className="py-12 flex justify-center">
          <Spinner />
        </div>
      ) : error ? (
        <p className="py-12 text-center text-sm text-error">{error}</p>
      ) : filtered.length === 0 ? (
        <p className="py-12 text-center text-sm text-muted-foreground">
          No records found.
        </p>
      ) : (
        <div className="flex flex-col gap-3">
          {filtered.map((s) => {
            const dateStr = s.attendance_date || new Date(s.marked_at).toISOString().split('T')[0];
            const timeStr = new Date(s.marked_at).toLocaleTimeString('en-US', {
              hour: '2-digit',
              minute: '2-digit',
              hour12: true,
            });
            const isOpen = open === s.id;
            return (
              <div key={s.id} className="glass overflow-hidden rounded-2xl border border-border">
                <button
                  onClick={() => setOpen(isOpen ? null : s.id)}
                  className="flex w-full items-center gap-3 p-4 text-left"
                >
                  <div className="gradient-primary flex h-11 w-11 items-center justify-center rounded-xl text-white">
                    <Users className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-medium">{s.course?.course_name || 'Course'}</p>
                    <p className="text-xs text-muted-foreground">
                      {formatShortDate(dateStr)} · {timeStr}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-primary capitalize">{s.status?.toLowerCase() || 'present'}</p>
                    <p className="text-xs text-muted-foreground">{s.course?.course_code || 'CS201'}</p>
                  </div>
                  <ChevronRight
                    className={`h-5 w-5 text-muted-foreground transition-transform ${isOpen ? 'rotate-90' : ''}`}
                  />
                </button>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden border-t border-border"
                    >
                      <div className="grid grid-cols-2 gap-3 p-4 text-sm sm:grid-cols-4">
                        <Detail label="Date" value={dateStr} />
                        <Detail label="Time marked" value={timeStr} />
                        <Detail label="Status" value={s.status || 'PRESENT'} />
                        <Detail label="Method" value={s.method || 'Face ID'} />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      )}
    </Container>
  );
}

function DateField({ label, value, onChange }) {
  return (
    <label className="flex flex-1 items-center gap-2 rounded-xl border border-border bg-surface-light px-3 py-2 text-sm">
      <span className="text-muted-foreground">{label}</span>
      <input
        type="date"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-transparent text-foreground outline-none [color-scheme:dark]"
      />
    </label>
  );
}

function Detail({ label, value }) {
  return (
    <div className="rounded-xl bg-surface-light px-3 py-2">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="font-medium">{value}</p>
    </div>
  );
}
