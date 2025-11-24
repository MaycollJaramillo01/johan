import { EstadoPublicacion, Prisma } from '@prisma/client';
import { prisma } from '../../config/db.js';

export const productosService = {
  listar: async (filtros: { estadoPublicacion?: EstadoPublicacion }) => {
    const where: Prisma.ProductoWhereInput = {};
    if (filtros.estadoPublicacion) {
      where.estadoPublicacion = filtros.estadoPublicacion;
    }
    return prisma.producto.findMany({ where, include: { variantes: true } });
  },
  obtenerDetalle: async (id: number) => {
    return prisma.producto.findUnique({ where: { id }, include: { variantes: true } });
  }
};
