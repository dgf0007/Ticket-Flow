// src/App.jsx
import './styles/global.css';
import './styles/theme.css';  
import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import LoginPage from './pages/Login/LoginPage';
import HomePage from './pages/HomePage';
import Sidebar from './components/Sidebar/Sidebar';
import LogoutPage from './pages/Logout/LogoutPage';    // ← importar

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem('auth') === 'true';
  });

  const handleLogin = () => {
    setIsAuthenticated(true);
    localStorage.setItem('auth', 'true');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('auth');
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/login"
          element={
            !isAuthenticated
              ? <LoginPage onLogin={handleLogin} />
              : <Navigate to="/" replace />
          }
        />

        {/* RUTA PÚBLICA: logout */}
        <Route
          path="/logout"
          element={<LogoutPage onLogout={handleLogout} />}
        />

        {/* Ruta protegida */}
        <Route
          path="/"
          element={
            isAuthenticated
              ? (
                  <div style={{ display: 'flex' }}>
                    <Sidebar />
                    <div style={{ marginLeft: '250px', padding: '20px', flex: 1 }}>
                      <HomePage onLogout={handleLogout} />
                    </div>
                  </div>
                )
              : <Navigate to="/login" replace />
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
