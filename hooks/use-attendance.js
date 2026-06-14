import { useState, useCallback } from 'react';
import { attendanceService } from '@/services/api/attendance-service';
import { apiClient } from '@/services/api/api-client';

export function useAttendance() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const markSelf = useCallback(async (courseId, qrCode, faceDescriptor) => {
    setLoading(true);
    setError(null);
    try {
      const res = await attendanceService.markSelf(courseId, qrCode, faceDescriptor);
      return { success: true, attendance: res };
    } catch (err) {
      setError(err.message || 'Verification & Check-in failed.');
      return { success: false, error: err };
    } finally {
      setLoading(false);
    }
  }, []);

  const enrollFace = useCallback(async (faceDescriptor) => {
    setLoading(true);
    setError(null);
    try {
      const res = await apiClient.post('/face/enroll', { face_descriptor: faceDescriptor });
      return { success: true, message: res.message };
    } catch (err) {
      setError(err.message || 'Face enrollment failed.');
      return { success: false, error: err };
    } finally {
      setLoading(false);
    }
  }, []);

  const getMyAttendance = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await attendanceService.getMyAttendance();
      return { success: true, records: res };
    } catch (err) {
      setError(err.message || 'Failed to fetch attendance history.');
      return { success: false, error: err };
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    loading,
    error,
    markSelf,
    enrollFace,
    getMyAttendance,
  };
}
