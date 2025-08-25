// src/hooks/Logout/useLogout.js
import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { logoutRequest } from '../../services/authService';

export default function useLogout() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const logout = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      await logoutRequest();
      localStorage.removeItem('token');
      navigate('/login', { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    } finally {
      setLoading(false);
    }
  }, [navigate]);

  return { logout, loading, error };
}
