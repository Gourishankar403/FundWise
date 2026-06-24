import { useState } from 'react';
import { authService } from '../services/authService';
import { useUserStore } from '../store/userStore';

export const useAuth = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { setUser, logout: logoutStore } = useUserStore();

  const signUp = async (email: string, password: string, name: string) => {
    setLoading(true);
    setError(null);
    
    const response = await authService.signUp(email, password, name);
    
    if (response.success && response.user) {
      setUser(response.user);
    } else if (!response.success) {
      setError(response.error || 'Sign up failed');
    }
    
    setLoading(false);
    return response;
  };

  const signIn = async (email: string, password: string) => {
    setLoading(true);
    setError(null);
    
    const response = await authService.signIn(email, password);
    
    if (response.success && response.user) {
      setUser(response.user);
    } else {
      setError(response.error || 'Sign in failed');
    }
    
    setLoading(false);
    return response;
  };

  const signInWithGoogle = async () => {
    setLoading(true);
    setError(null);

    const response = await authService.signInWithGoogle();

    if (response.success && response.user) {
      setUser(response.user);
    } else {
      setError(response.error || 'Google sign in failed');
    }

    setLoading(false);
    return response;
  };

  const logout = async () => {
    setLoading(true);
    setError(null);
    
    const response = await authService.signOut();
    
    if (response.success) {
      logoutStore();
    } else {
      setError(response.error || 'Logout failed');
    }
    
    setLoading(false);
    return response;
  };

  const clearError = () => setError(null);

  return {
    signUp,
    signIn,
    signInWithGoogle,
    logout,
    loading,
    error,
    clearError,
  };
};
