import { useState, useCallback } from 'react';
import { useAttendanceStore } from '@/stores/attendance-store';
import { toast } from '@/stores/toast-store';

export function useSession() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const store = useAttendanceStore();

  const startSession = useCallback(async (classId, roomId) => {
    setLoading(true);
    setError(null);
    try {
      const res = await store.startSession(classId, roomId);
      toast.success('Attendance session started');
      return { success: true, session: res.session };
    } catch (err) {
      setError(err.message || 'Failed to start session.');
      toast.error(err.message || 'Failed to start session.');
      return { success: false, error: err };
    } finally {
      setLoading(false);
    }
  }, [store]);

  const endSession = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      await store.endSession();
      toast.info('Session ended successfully');
      return { success: true };
    } catch (err) {
      setError(err.message || 'Failed to end session.');
      toast.error(err.message || 'Failed to end session.');
      return { success: false, error: err };
    } finally {
      setLoading(false);
    }
  }, [store]);

  const refreshSessionQr = useCallback(async () => {
    try {
      await store.refreshToken();
    } catch (err) {
      console.error('Failed to refresh session QR:', err);
    }
  }, [store]);

  const fetchAttendance = useCallback(async () => {
    try {
      await store.fetchSessionAttendance();
    } catch (err) {
      console.error('Failed to fetch attendance:', err);
    }
  }, [store]);

  return {
    sessionActive: store.sessionActive,
    sessionStart: store.sessionStart,
    sessionId: store.sessionId,
    students: store.students,
    qrToken: store.qrToken,
    counts: store.counts(),
    loading,
    error,
    startSession,
    endSession,
    refreshSessionQr,
    fetchAttendance,
  };
}
