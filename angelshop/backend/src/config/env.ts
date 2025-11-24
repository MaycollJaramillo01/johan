import dotenv from 'dotenv';

dotenv.config();

export const env = {
  port: process.env.PORT ? Number(process.env.PORT) : 4000,
  databaseUrl: process.env.DATABASE_URL ?? '',
  jwtSecret: process.env.JWT_SECRET ?? 'devsecret',
  jwtRefreshSecret: process.env.JWT_REFRESH_SECRET ?? 'devrefresh',
  smtp: {
    host: process.env.SMTP_HOST ?? '',
    port: Number(process.env.SMTP_PORT ?? 587),
    user: process.env.SMTP_USER ?? '',
    password: process.env.SMTP_PASSWORD ?? '',
    from: process.env.SMTP_FROM ?? 'no-reply@example.com'
  },
  frontendOrigin: process.env.FRONTEND_ORIGIN ?? 'http://localhost:5173',
  recaptchaSecret: process.env.RECAPTCHA_SECRET ?? '',
  ga4MeasurementId: process.env.GA4_MEASUREMENT_ID ?? ''
};
