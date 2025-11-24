import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { prisma } from '../../config/db.js';
import { env } from '../../config/env.js';

const jwtOptions = { expiresIn: '15m' } as const;
const refreshOptions = { expiresIn: '7d' } as const;

export const authService = {
  login: async (email: string, password: string) => {
    const usuario = await prisma.usuario.findUnique({ where: { email } });
    if (!usuario || !usuario.activo) return null;
    const valido = await bcrypt.compare(password, usuario.passwordHash);
    if (!valido) return null;
    const token = jwt.sign({ sub: usuario.id, rol: usuario.rol }, env.jwtSecret, jwtOptions);
    const refresh = jwt.sign({ sub: usuario.id }, env.jwtRefreshSecret, refreshOptions);
    return { token, refresh, usuario };
  },
  refresh: (token: string) => {
    const payload = jwt.verify(token, env.jwtRefreshSecret) as { sub: number };
    const nuevo = jwt.sign({ sub: payload.sub }, env.jwtSecret, jwtOptions);
    const nuevoRefresh = jwt.sign({ sub: payload.sub }, env.jwtRefreshSecret, refreshOptions);
    return { token: nuevo, refresh: nuevoRefresh };
  }
};
