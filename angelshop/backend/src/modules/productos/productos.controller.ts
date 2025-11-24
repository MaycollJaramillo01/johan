import { Request, Response } from 'express';
import { productosService } from './productos.service.js';
import { EstadoPublicacion } from '@prisma/client';
import { StatusCodes } from 'http-status-codes';

export const listarProductos = async (req: Request, res: Response) => {
  const estado = req.query.estadoPublicacion as EstadoPublicacion | undefined;
  const productos = await productosService.listar({ estadoPublicacion: estado });
  res.json(productos);
};

export const obtenerProducto = async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const producto = await productosService.obtenerDetalle(id);
  if (!producto) {
    return res.status(StatusCodes.NOT_FOUND).json({ message: 'Producto no encontrado' });
  }
  res.json(producto);
};
