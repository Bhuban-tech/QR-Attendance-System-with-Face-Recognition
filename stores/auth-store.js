import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { authService } from '@/services/api/auth-service';

export const useAuthStore = create()(
  persist(
    (set, get) => ({
      user: null,
      accessToken: null,
      refreshToken: null,

      login: async (email, password) => {
        const response = await authService.login(email, password);
        // response.data contains: { accessToken, refreshToken, user: { id, email, full_name, role } }
        set({
          user: response.user,
          accessToken: response.accessToken,
          refreshToken: response.refreshToken,
        });
        return response.user;
      },

      signup: async (name, email, password) => {
        // Register the user
        await authService.register(name, email, password, 'TEACHER');
        // Auto-login after registration
        return get().login(email, password);
      },

      refresh: (newAccessToken) => {
        set({ accessToken: newAccessToken });
      },

      logout: () => {
        set({
          user: null,
          accessToken: null,
          refreshToken: null,
        });
      },
    }),
    {
      name: 'scanin-auth',
      // Only persist tokens and basic user profile
      partialize: (state) => ({
        user: state.user,
        accessToken: state.accessToken,
        refreshToken: state.refreshToken,
      }),
    }
  )
);
