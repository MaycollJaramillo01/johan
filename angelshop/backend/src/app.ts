import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import rateLimit from 'express-rate-limit';
import { env } from './config/env.js';
import productosRoutes from './modules/productos/productos.routes.js';
import variantesRoutes from './modules/variantes/variantes.routes.js';
import reservasRoutes, { adminReservasRouter, adminReportesRouter } from './modules/reservas/reservas.routes.js';
import authRoutes from './modules/auth/auth.routes.js';
import { crearReservasJob } from './jobs/expiracionReservas.job.js';
import { crearRecordatoriosJob } from './jobs/recordatoriosReservas.job.js';
import { notificacionesRouter } from './modules/notificaciones/notificaciones.service.js';

const app = express();

app.use(helmet());
app.use(cors({ origin: env.frontendOrigin, credentials: true }));
app.use(express.json());
app.use(cookieParser());

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100
});

app.use(limiter);

app.get('/health', (_req, res) => res.json({ status: 'ok' }));

app.use('/v1/productos', productosRoutes);
app.use('/v1/variantes', variantesRoutes);
app.use('/v1/reservas', reservasRoutes);
app.use('/v1/auth', authRoutes);
app.use('/v1/admin/reservas', adminReservasRouter);
app.use('/v1/admin/reportes', adminReportesRouter);
app.use('/v1/notificaciones', notificacionesRouter);

crearReservasJob();
crearRecordatoriosJob();

export default app;
