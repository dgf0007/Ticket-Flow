// src/components/Logout/LogoutContent.jsx
import React from 'react';
import styles from '../../styles/LogoutPage.module.css';

export default function LogoutContent({ loading, error }) {
  return (
    <div className={styles.container}>
      {loading && (
        <>
          <i className="fa fa-spinner fa-pulse" aria-hidden="true"></i>
          <p>Cerrando sesión…</p>
        </>
      )}
      {error && (
        <div className={styles.error}>
          <p>Ocurrió un error al cerrar sesión:</p>
          <pre>{error}</pre>
        </div>
      )}
    </div>
  );
}
