import { Request, Response } from 'express';
import { authService } from './auth.service.js';
import { StatusCodes } from 'http-status-codes';

export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body;
  const result = await authService.login(email, password);
  if (!result) return res.status(StatusCodes.UNAUTHORIZED).json({ message: 'Credenciales inválidas' });
  res.json(result);
};

export const refresh = (req: Request, res: Response) => {
  const { refresh: refreshToken } = req.body;
  try {
    const tokens = authService.refresh(refreshToken);
    res.json(tokens);
  } catch (error) {
    res.status(StatusCodes.UNAUTHORIZED).json({ message: 'Refresh inválido', error: String(error) });
  }
};
