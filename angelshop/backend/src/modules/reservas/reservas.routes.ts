import { Router } from 'express';
import {
  crearReserva,
  obtenerReservaPorCodigo,
  cancelarReserva,
  marcarRetirada
} from './reservas.controller.js';
import { prisma } from '../../config/db.js';

const router = Router();

router.post('/', crearReserva);
router.get('/:codigo', obtenerReservaPorCodigo);
router.patch('/:id/cancelar', cancelarReserva);
router.patch('/:id/retirar', marcarRetirada);

export const adminReservasRouter = Router();
adminReservasRouter.get('/', async (req, res) => {
  const estado = req.query.estado as string | undefined;
  const desde = req.query.desde as string | undefined;
  const hasta = req.query.hasta as string | undefined;
  const where: any = {};
  if (estado) where.estado = estado;
  if (desde || hasta) {
    where.fechaCreacion = {};
    if (desde) where.fechaCreacion.gte = new Date(desde);
    if (hasta) where.fechaCreacion.lte = new Date(hasta);
  }
  const reservas = await prisma.reserva.findMany({ where, include: { variante: true } });
  res.json(reservas);
});

export const adminReportesRouter = Router();
adminReportesRouter.get('/demanda', async (_req, res) => {
  const demanda = await prisma.variante.findMany({
    select: { talla: true, color: true, stockReservado: true }
  });
  res.json(demanda);
});

export default router;
