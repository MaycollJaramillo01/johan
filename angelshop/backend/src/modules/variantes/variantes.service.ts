import { Prisma } from '@prisma/client';
import { prisma } from '../../config/db.js';

export const variantesService = {
  listarPorProducto: async (productoId: number) => {
    return prisma.variante.findMany({ where: { productoId } });
  },
  actualizar: async (id: number, data: Prisma.VarianteUpdateInput) => {
    return prisma.variante.update({ where: { id }, data });
  }
};
