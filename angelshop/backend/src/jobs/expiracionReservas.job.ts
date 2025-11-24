import cron from 'node-cron';
import { EstadoReserva } from '@prisma/client';
import { prisma } from '../config/db.js';
import { enviarEmail } from '../modules/notificaciones/notificaciones.service.js';
import { emitEvento } from '../realtime/socket.js';

export const crearReservasJob = () => {
  cron.schedule('*/10 * * * *', async () => {
    const ahora = new Date();
    const expiradas = await prisma.reserva.findMany({
      where: { estado: EstadoReserva.activa, fechaExpiracion: { lte: ahora } }
    });

    for (const reserva of expiradas) {
      await prisma.$transaction(async (tx) => {
        await tx.reserva.update({ where: { id: reserva.id }, data: { estado: EstadoReserva.expirada } });
        await tx.variante.update({
          where: { id: reserva.varianteId },
          data: { stockDisponible: { increment: 1 }, stockReservado: { decrement: 1 } }
        });
        await tx.notificacion.create({
          data: {
            reservaId: reserva.id,
            tipo: 'expiracion',
            canal: 'email',
            mensaje: 'Reserva expirada'
          }
        });
      });
      await enviarEmail(reserva.emailCliente, 'Reserva expirada', `<p>Tu reserva ${reserva.codigo} ha expirado.</p>`);
      emitEvento('reserva:expirada', { id: reserva.id, codigo: reserva.codigo });
    }
  });
};
