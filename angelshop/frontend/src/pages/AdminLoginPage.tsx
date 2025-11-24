import { useState } from 'react';
import { api } from '../services/apiClient';

const AdminLoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [mensaje, setMensaje] = useState('');

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const resp = await api.post('/auth/login', { email, password });
      localStorage.setItem('token', resp.data.token);
      setMensaje('Ingreso correcto');
    } catch (error) {
      setMensaje('Credenciales inválidas');
    }
  };

  return (
    <main className="container card">
      <h1>Panel administrativo</h1>
      <form onSubmit={onSubmit}>
        <label htmlFor="email">Correo</label>
        <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <label htmlFor="password">Contraseña</label>
        <input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        <button className="button" style={{ marginTop: '1rem' }}>Ingresar</button>
      </form>
      {mensaje && <p role="status">{mensaje}</p>}
    </main>
  );
};

export default AdminLoginPage;
