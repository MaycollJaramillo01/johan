import { Router } from 'express';
import nodemailer from 'nodemailer';
import { env } from '../../config/env.js';

export const crearTransporter = () =>
  nodemailer.createTransport({
    host: env.smtp.host,
    port: env.smtp.port,
    secure: env.smtp.port === 465,
    auth: { user: env.smtp.user, pass: env.smtp.password }
  });

export const enviarEmail = async (to: string, subject: string, html: string) => {
  const transporter = crearTransporter();
  await transporter.sendMail({ from: env.smtp.from, to, subject, html });
};

export const notificacionesRouter = Router();

notificacionesRouter.post('/prueba', async (req, res) => {
  try {
    await enviarEmail(env.smtp.user, 'Prueba Angel Shop', '<p>Configuración correcta</p>');
    res.json({ ok: true });
  } catch (error) {
    res.status(500).json({ ok: false, error: String(error) });
  }
});
