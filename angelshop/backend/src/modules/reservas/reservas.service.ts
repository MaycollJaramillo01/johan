import { EstadoReserva, Prisma } from '@prisma/client';
import { prisma } from '../../config/db.js';
import { nanoid } from 'nanoid';
import { enviarEmail } from '../notificaciones/notificaciones.service.js';
import { emitEvento } from '../../realtime/socket.js';

const generarCodigo = () => `AS-${nanoid(8)}`;

export const reservasService = {
  crear: async (data: { varianteId: number; nombre: string; email: string; telefono: string; ventanaHoras: number }) => {
    if (![24, 48, 72].includes(data.ventanaHoras)) {
      throw new Error('Ventana no permitida');
    }

    const ahora = new Date();
    const fechaExpiracion = new Date(ahora.getTime() + data.ventanaHoras * 60 * 60 * 1000);

    const result = await prisma.$transaction(async (tx) => {
      const variante = await tx.variante.findUnique({ where: { id: data.varianteId }, lock: { mode: 'ForUpdate' } });
      if (!variante || variante.stockDisponible <= 0) {
        throw new Error('Sin stock');
      }
      await tx.variante.update({
        where: { id: variante.id },
        data: {
          stockDisponible: { decrement: 1 },
          stockReservado: { increment: 1 }
        }
      });

      const reserva = await tx.reserva.create({
        data: {
          codigo: generarCodigo(),
          varianteId: variante.id,
          nombreCliente: data.nombre,
          emailCliente: data.email,
          telefonoCliente: data.telefono,
          estado: EstadoReserva.activa,
          fechaExpiracion,
          ventanaHoras: data.ventanaHoras
        }
      });
      return reserva;
    });

    await enviarEmail(data.email, 'Reserva confirmada', `<p>Tu reserva ${result.codigo} expira el ${fechaExpiracion.toISOString()}</p>`);
    emitEvento('reserva:creada', { codigo: result.codigo, varianteId: data.varianteId });
    return result;
  },

  obtenerPorCodigo: async (codigo: string) => prisma.reserva.findUnique({ where: { codigo }, include: { variante: true } }),

  cancelar: async (id: number) =>
    prisma.$transaction(async (tx) => {
      const reserva = await tx.reserva.findUnique({ where: { id } });
      if (!reserva || reserva.estado !== EstadoReserva.activa) {
        throw new Error('Reserva no cancelable');
      }
      await tx.reserva.update({ where: { id }, data: { estado: EstadoReserva.cancelada } });
      await tx.variante.update({
        where: { id: reserva.varianteId },
        data: { stockDisponible: { increment: 1 }, stockReservado: { decrement: 1 } }
      });
      emitEvento('reserva:cancelada', { id });
      return true;
    }),

  marcarRetirada: async (id: number) =>
    prisma.reserva.update({ where: { id }, data: { estado: EstadoReserva.retirada } })
};
