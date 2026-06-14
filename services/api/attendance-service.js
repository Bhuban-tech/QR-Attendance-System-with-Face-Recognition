import { apiClient } from './api-client';

export const attendanceService = {
  async markSelf(courseId, qrCode, faceDescriptor) {
    return apiClient.post('/attendance/mark-self', {
      course_id: courseId,
      qr_code: qrCode,
      face_descriptor: faceDescriptor,
    });
  },

  async getTodayAttendance(courseId) {
    return apiClient.get(`/attendance/today/${courseId}`);
  },

  async getMyAttendance() {
    return apiClient.get('/attendance/my');
  },

  async markStudentForSession(sessionId, studentId, method, confidence) {
    return apiClient.post('/attendance/mark', {
      sessionId,
      studentId,
      method,
      confidence,
    });
  },

  async bulkMarkPresent(sessionId, reason) {
    return apiClient.post('/attendance/bulk-mark-present', {
      sessionId,
      reason,
    });
  },

  async getSessionAttendance(sessionId) {
    return apiClient.get(`/attendance/session/${sessionId}`);
  },
};
