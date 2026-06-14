import axios from 'axios';
import { useAuthStore } from '@/stores/auth-store';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request Interceptor: Attach access token
apiClient.interceptors.request.use(
  (config) => {
    const state = useAuthStore.getState();
    const token = state?.accessToken;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

let isRefreshing = false;
let failedQueue = [];

const processQueue = (error, token = null) => {
  failedQueue.forEach((prom) => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token);
    }
  });
  failedQueue = [];
};

// Response Interceptor: Handle success and 401 refresh token flow
apiClient.interceptors.response.use(
  (response) => {
    // Backend standard wraps payload in { success: true, data: ... }
    if (response.data && response.data.success) {
      return response.data.data;
    }
    return response.data;
  },
  async (error) => {
    const originalRequest = error.config;

    // Check if network error
    if (!error.response) {
      const networkError = new Error('Network error. Please check your internet connection.');
      networkError.status = 0;
      networkError.code = 'NETWORK_ERROR';
      return Promise.reject(networkError);
    }

    const { status, data } = error.response;

    // Handle 401 and try refreshing token
    if (status === 401 && !originalRequest._retry) {
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        })
          .then((token) => {
            originalRequest.headers.Authorization = `Bearer ${token}`;
            return apiClient(originalRequest);
          })
          .catch((err) => {
            return Promise.reject(err);
          });
      }

      originalRequest._retry = true;
      isRefreshing = true;

      const { refreshToken: currentRefreshToken, refresh: triggerStoreRefresh, logout } = useAuthStore.getState();

      if (!currentRefreshToken) {
        logout();
        const customErr = new Error('Session expired. Please log in again.');
        customErr.status = 401;
        customErr.code = 'SESSION_EXPIRED';
        return Promise.reject(customErr);
      }

      try {
        // We use a clean separate axios request to avoid interceptor recursion
        const refreshResponse = await axios.post(`${API_BASE_URL}/auth/refresh`, {
          refreshToken: currentRefreshToken,
        });

        if (refreshResponse.data && refreshResponse.data.success) {
          const newAccessToken = refreshResponse.data.data.accessToken;
          triggerStoreRefresh(newAccessToken);
          
          processQueue(null, newAccessToken);
          originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
          return apiClient(originalRequest);
        } else {
          throw new Error('Refresh token invalid');
        }
      } catch (refreshError) {
        processQueue(refreshError, null);
        logout();
        const customErr = new Error('Session expired. Please log in again.');
        customErr.status = 401;
        customErr.code = 'SESSION_EXPIRED';
        return Promise.reject(customErr);
      } finally {
        isRefreshing = false;
      }
    }

    // Normalize error details from standard { success: false, error: { message, code } }
    const backendErrorMsg = data?.error?.message || data?.message || 'An unexpected error occurred.';
    const backendErrorCode = data?.error?.code || data?.code || 'UNKNOWN_ERROR';

    const normalizedError = new Error(backendErrorMsg);
    normalizedError.status = status;
    normalizedError.code = backendErrorCode;

    return Promise.reject(normalizedError);
  }
);
