// src/pages/Logout/LogoutPage.jsx
import React, { useEffect } from 'react';
import useLogout from '../../hooks/Logout/useLogout';
import LogoutContent from '../../components/Logout/LogoutContent';

export default function LogoutPage({ onLogout }) {
  const { logout, loading, error } = useLogout();

  useEffect(() => {
    // primero informamos al App.jsx que cierre la sesión en el estado
    onLogout();
    // luego lanzamos la petición al backend y la redirección al login
    logout();
  }, [onLogout, logout]);

  return <LogoutContent loading={loading} error={error} />;
}
