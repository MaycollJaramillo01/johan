import { api } from './apiClient';

export const crearReserva = (payload: {
  varianteId: number;
  nombre: string;
  email: string;
  telefono: string;
  ventanaHoras: number;
}) => api.post('/reservas', payload).then((r) => r.data);

export const obtenerReserva = (codigo: string) => api.get(`/reservas/${codigo}`).then((r) => r.data);
