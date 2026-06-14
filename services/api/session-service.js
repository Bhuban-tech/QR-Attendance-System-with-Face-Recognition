import { apiClient } from './api-client';

export const sessionService = {
  async startSession(classId, roomId, startsAt, endsAt) {
    return apiClient.post('/sessions/start', {
      classId,
      roomId,
      startsAt,
      endsAt,
    });
  },

  async stopSession(sessionId) {
    return apiClient.post(`/sessions/${sessionId}/stop`);
  },

  async getActiveSessions() {
    return apiClient.get('/sessions/active');
  },

  async rotateQr(sessionId) {
    return apiClient.post(`/sessions/${sessionId}/rotate-qr`);
  },

  async getCurrentQr(sessionId) {
    return apiClient.get(`/sessions/${sessionId}/qr`);
  },
};
