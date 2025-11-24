import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { obtenerReserva } from '../services/reservasApi';

const ReservationStatusPage = () => {
  const { codigo } = useParams();
  const [reserva, setReserva] = useState<any>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    if (codigo) {
      obtenerReserva(codigo)
        .then(setReserva)
        .catch(() => setError('No encontramos tu reserva.'));
    }
  }, [codigo]);

  if (error) return <p className="container" role="alert">{error}</p>;
  if (!reserva) return <p className="container">Cargando...</p>;

  return (
    <main className="container card">
      <h1>Estado de la reserva</h1>
      <p>Código: {reserva.codigo}</p>
      <p>Estado: {reserva.estado}</p>
      <p>Expira: {new Date(reserva.fechaExpiracion).toLocaleString()}</p>
      <p>Variante: {reserva.variante?.talla} / {reserva.variante?.color}</p>
    </main>
  );
};

export default ReservationStatusPage;
