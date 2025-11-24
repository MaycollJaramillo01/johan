import { useEffect, useState } from 'react';
import { api } from '../services/apiClient';

const AdminDashboardPage = () => {
  const [reservas, setReservas] = useState<any[]>([]);

  useEffect(() => {
    api.get('/admin/reservas').then((r) => setReservas(r.data ?? [])).catch(() => setReservas([]));
  }, []);

  const activas = reservas.filter((r) => r.estado === 'activa').length;
  const expiradas = reservas.filter((r) => r.estado === 'expirada').length;

  return (
    <main className="container">
      <h1>Dashboard</h1>
      <div className="card" style={{ display: 'grid', gap: '1rem', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))' }}>
        <div>
          <h2>Reservas activas</h2>
          <p>{activas}</p>
        </div>
        <div>
          <h2>Reservas expiradas</h2>
          <p>{expiradas}</p>
        </div>
      </div>
      <section className="card" style={{ marginTop: '1rem' }}>
        <h2>Listado de reservas</h2>
        <table width="100%">
          <thead>
            <tr>
              <th>Código</th>
              <th>Cliente</th>
              <th>Estado</th>
              <th>Expiración</th>
            </tr>
          </thead>
          <tbody>
            {reservas.map((r) => (
              <tr key={r.id}>
                <td>{r.codigo}</td>
                <td>{r.nombreCliente}</td>
                <td>{r.estado}</td>
                <td>{new Date(r.fechaExpiracion).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </main>
  );
};

export default AdminDashboardPage;
