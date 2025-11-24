import { useEffect, useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { fetchProducto } from '../services/productosApi';
import { crearReserva } from '../services/reservasApi';
import { io } from 'socket.io-client';
import { trackEvent } from '../state/analytics';

const socket = io('http://localhost:4000');

const ventanas = [24, 48, 72];

const ProductDetailPage = () => {
  const { id } = useParams();
  const [producto, setProducto] = useState<any>(null);
  const [varianteId, setVarianteId] = useState<number | null>(null);
  const [mensaje, setMensaje] = useState('');
  const [form, setForm] = useState({ nombre: '', email: '', telefono: '', ventanaHoras: 24 });

  useEffect(() => {
    if (id) fetchProducto(id).then(setProducto);
    socket.on('reserva:creada', () => id && fetchProducto(id).then(setProducto));
    socket.on('reserva:expirada', () => id && fetchProducto(id).then(setProducto));
    return () => {
      socket.off('reserva:creada');
      socket.off('reserva:expirada');
    };
  }, [id]);

  const varianteSeleccionada = useMemo(
    () => producto?.variantes.find((v: any) => v.id === varianteId),
    [producto, varianteId]
  );

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!varianteId) return setMensaje('Selecciona una variante');
    try {
      const reserva = await crearReserva({ ...form, varianteId, ventanaHoras: Number(form.ventanaHoras) });
      setMensaje(`Reserva creada. Código: ${reserva.codigo}`);
      trackEvent('reserva_creada', { codigo: reserva.codigo, varianteId });
    } catch (error) {
      setMensaje('No se pudo crear la reserva, revisa disponibilidad.');
    }
  };

  if (!producto) return <p className="container">Cargando...</p>;

  return (
    <main className="container">
      <h1>{producto.nombre}</h1>
      <p>{producto.descripcion}</p>
      <section className="card" aria-label="Variantes">
        <h2>Variantes</h2>
        <ul>
          {producto.variantes.map((v: any) => (
            <li key={v.id} style={{ marginBottom: '0.5rem' }}>
              <label>
                <input
                  type="radio"
                  name="variante"
                  value={v.id}
                  onChange={() => setVarianteId(v.id)}
                  aria-label={`Talla ${v.talla}, color ${v.color}`}
                />{' '}
                {v.talla} / {v.color} — Stock: {v.stockDisponible}
              </label>
            </li>
          ))}
        </ul>
      </section>

      <section className="card" aria-label="Formulario de reserva">
        <h2>Reserva sin pago</h2>
        <form onSubmit={onSubmit}>
          <div>
            <label htmlFor="nombre">Nombre completo</label>
            <input
              id="nombre"
              required
              value={form.nombre}
              onChange={(e) => setForm((f) => ({ ...f, nombre: e.target.value }))}
            />
          </div>
          <div>
            <label htmlFor="email">Correo electrónico</label>
            <input
              id="email"
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
            />
          </div>
          <div>
            <label htmlFor="telefono">Teléfono</label>
            <input
              id="telefono"
              required
              value={form.telefono}
              onChange={(e) => setForm((f) => ({ ...f, telefono: e.target.value }))}
            />
          </div>
          <div>
            <label htmlFor="ventana">Ventana de horas</label>
            <select
              id="ventana"
              value={form.ventanaHoras}
              onChange={(e) => setForm((f) => ({ ...f, ventanaHoras: Number(e.target.value) }))}
            >
              {ventanas.map((h) => (
                <option key={h} value={h}>
                  {h} horas
                </option>
              ))}
            </select>
          </div>
          <button className="button" style={{ marginTop: '1rem' }} type="submit">
            Reservar
          </button>
        </form>
        {mensaje && <p role="status">{mensaje}</p>}
        {varianteSeleccionada && varianteSeleccionada.stockDisponible === 0 && (
          <p role="alert">Esta variante no tiene stock disponible.</p>
        )}
      </section>
    </main>
  );
};

export default ProductDetailPage;
