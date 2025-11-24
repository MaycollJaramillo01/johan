import { Request, Response } from 'express';
import { variantesService } from './variantes.service.js';
import { StatusCodes } from 'http-status-codes';

export const listarVariantes = async (req: Request, res: Response) => {
  const productoId = Number(req.query.productoId);
  const variantes = await variantesService.listarPorProducto(productoId);
  res.json(variantes);
};

export const actualizarVariante = async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  try {
    const variante = await variantesService.actualizar(id, req.body);
    res.json(variante);
  } catch (error) {
    res.status(StatusCodes.NOT_FOUND).json({ message: 'Variante no encontrada', error: String(error) });
  }
};
