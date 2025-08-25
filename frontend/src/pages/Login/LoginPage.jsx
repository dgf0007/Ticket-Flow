import React, { useState } from 'react';

export default function LoginPage({ onLogin }) {
  const [email, setEmail]       = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = e => {
    e.preventDefault();
    // Aquí iría la llamada real a tu API...
    console.log('Simulando login', { email, password });
    // Después de un login exitoso, avisamos a App:
    onLogin();
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Iniciar Sesión</h1>
      <form onSubmit={handleSubmit} style={styles.form}>
        <label style={styles.label}>
          Correo electrónico
          <input
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
            style={styles.input}
          />
        </label>
        <label style={styles.label}>
          Contraseña
          <input
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
            style={styles.input}
          />
        </label>
        <button type="submit" style={styles.button}>
          Login
        </button>
      </form>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: 360,
    margin: '100px auto',
    padding: '2rem',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    borderRadius: 8,
    fontFamily: 'Arial, sans-serif'
  },
  title: {
    textAlign: 'center',
    marginBottom: '1.5rem'
  },
  form: {
    display: 'flex',
    flexDirection: 'column'
  },
  label: {
    marginBottom: '1rem',
    fontSize: '0.9rem',
    display: 'flex',
    flexDirection: 'column'
  },
  input: {
    padding: '0.5rem',
    fontSize: '1rem',
    borderRadius: 4,
    border: '1px solid #ccc',
    marginTop: '0.25rem'
  },
  button: {
    padding: '0.75rem',
    fontSize: '1rem',
    background: '#007bff',
    color: '#fff',
    border: 'none',
    borderRadius: 4,
    cursor: 'pointer'
  }
};
