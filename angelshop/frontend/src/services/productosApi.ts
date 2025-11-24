import { api } from './apiClient';

export const fetchProductos = () => api.get('/productos').then((r) => r.data);
export const fetchProducto = (id: string) => api.get(`/productos/${id}`).then((r) => r.data);
export const fetchVariantes = (productoId: string) => api.get(`/variantes`, { params: { productoId } }).then((r) => r.data);
