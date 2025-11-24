import { Request, Response } from 'express';
import { reservasService } from './reservas.service.js';
import { StatusCodes } from 'http-status-codes';

export const crearReserva = async (req: Request, res: Response) => {
  try {
    const { varianteId, nombre, email, telefono, ventanaHoras } = req.body;
    const reserva = await reservasService.crear({
      varianteId: Number(varianteId),
      nombre,
      email,
      telefono,
      ventanaHoras: Number(ventanaHoras)
    });
    res.status(StatusCodes.CREATED).json(reserva);
  } catch (error) {
    res.status(StatusCodes.CONFLICT).json({ message: 'No se pudo crear la reserva', error: String(error) });
  }
};

export const obtenerReservaPorCodigo = async (req: Request, res: Response) => {
  const reserva = await reservasService.obtenerPorCodigo(req.params.codigo);
  if (!reserva) return res.status(StatusCodes.NOT_FOUND).json({ message: 'Reserva no encontrada' });
  res.json(reserva);
};

export const cancelarReserva = async (req: Request, res: Response) => {
  try {
    await reservasService.cancelar(Number(req.params.id));
    res.json({ ok: true });
  } catch (error) {
    res.status(StatusCodes.BAD_REQUEST).json({ message: 'No se pudo cancelar', error: String(error) });
  }
};

export const marcarRetirada = async (req: Request, res: Response) => {
  try {
    const reserva = await reservasService.marcarRetirada(Number(req.params.id));
    res.json(reserva);
  } catch (error) {
    res.status(StatusCodes.BAD_REQUEST).json({ message: 'No se pudo actualizar', error: String(error) });
  }
};
