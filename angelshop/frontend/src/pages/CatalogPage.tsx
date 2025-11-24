import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchProductos } from '../services/productosApi';
import { io } from 'socket.io-client';

interface Variante {
  id: number;
  talla: string;
  color: string;
  stockDisponible: number;
}

interface Producto {
  id: number;
  nombre: string;
  descripcion: string;
  variantes: Variante[];
}

const socket = io('http://localhost:4000');

const CatalogPage = () => {
  const [productos, setProductos] = useState<Producto[]>([]);

  useEffect(() => {
    fetchProductos().then(setProductos);
    socket.on('reserva:creada', () => fetchProductos().then(setProductos));
    return () => {
      socket.off('reserva:creada');
    };
  }, []);

  return (
    <main className="container">
      <h1>Catálogo Angel Shop</h1>
      <p>Selecciona una prenda para ver tallas, colores y reservar.</p>
      <div aria-live="polite">
        {productos.map((p) => (
          <div className="card" key={p.id} style={{ marginBottom: '1rem' }}>
            <h2>{p.nombre}</h2>
            <p>{p.descripcion}</p>
            <p>
              Variantes disponibles: {p.variantes.filter((v) => v.stockDisponible > 0).length}/{p.variantes.length}
            </p>
            <Link to={`/producto/${p.id}`} className="button" aria-label={`Ver ${p.nombre}`}>
              Ver detalles
            </Link>
          </div>
        ))}
      </div>
    </main>
  );
};

export default CatalogPage;
