import { useState, useCallback } from 'react';
import { useAuthStore } from '@/stores/auth-store';

export function useAuth() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const { user, login: storeLogin, signup: storeSignup, logout: storeLogout } = useAuthStore();

  const login = useCallback(async (email, password) => {
    setLoading(true);
    setError(null);
    try {
      const user = await storeLogin(email, password);
      return { success: true, user };
    } catch (err) {
      setError(err.message || 'Login failed.');
      return { success: false, error: err };
    } finally {
      setLoading(false);
    }
  }, [storeLogin]);

  const signup = useCallback(async (name, email, password) => {
    setLoading(true);
    setError(null);
    try {
      const user = await storeSignup(name, email, password);
      return { success: true, user };
    } catch (err) {
      setError(err.message || 'Sign up failed.');
      return { success: false, error: err };
    } finally {
      setLoading(false);
    }
  }, [storeSignup]);

  const logout = useCallback(() => {
    storeLogout();
  }, [storeLogout]);

  return {
    user,
    loading,
    error,
    login,
    signup,
    logout,
  };
}
