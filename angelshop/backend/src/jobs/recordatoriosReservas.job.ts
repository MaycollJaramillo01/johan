import cron from 'node-cron';
import { EstadoReserva } from '@prisma/client';
import { prisma } from '../config/db.js';
import { enviarEmail } from '../modules/notificaciones/notificaciones.service.js';
import { emitEvento } from '../realtime/socket.js';

const HORAS_ANTICIPACION = 6;

export const crearRecordatoriosJob = () => {
  cron.schedule('*/10 * * * *', async () => {
    const ahora = new Date();
    const ventanaInicio = new Date(ahora.getTime() + HORAS_ANTICIPACION * 60 * 60 * 1000 - 5 * 60 * 1000);
    const ventanaFin = new Date(ahora.getTime() + HORAS_ANTICIPACION * 60 * 60 * 1000 + 5 * 60 * 1000);

    const reservas = await prisma.reserva.findMany({
      where: {
        estado: EstadoReserva.activa,
        fechaExpiracion: { gte: ventanaInicio, lte: ventanaFin }
      }
    });

    for (const reserva of reservas) {
      await prisma.notificacion.create({
        data: {
          reservaId: reserva.id,
          tipo: 'recordatorio',
          canal: 'email',
          mensaje: 'Tu reserva está próxima a vencer'
        }
      });
      await enviarEmail(
        reserva.emailCliente,
        'Recordatorio de reserva',
        `<p>Tu reserva ${reserva.codigo} vence pronto (${reserva.fechaExpiracion.toISOString()}).</p>`
      );
      emitEvento('recordatorio_enviado', { codigo: reserva.codigo });
    }
  });
};
