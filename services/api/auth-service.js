import { apiClient } from './api-client';

export const authService = {
  async login(email, password) {
    return apiClient.post('/auth/login', { email, password });
  },

  async register(fullName, email, password, role = 'TEACHER') {
    return apiClient.post('/auth/register', {
      full_name: fullName,
      email,
      password,
      role,
    });
  },

  async getProfile() {
    return apiClient.get('/auth/profile');
  },
};
