# Angel Shop

Plataforma de reservas para tienda de ropa Angel Shop.

## Requisitos
- Node.js 18+
- PostgreSQL 14+

## Backend
```bash
cd backend
cp .env.example .env
# Actualiza DATABASE_URL y credenciales SMTP
npm install
npx prisma migrate dev
npm run dev
```

## Frontend
```bash
cd frontend
npm install
npm run dev
```

### Scripts principales
- `npm run dev`: Ejecuta el servidor o frontend en modo desarrollo.
- `npm run build`: Compila TypeScript.
- `npm test`: Espacio para pruebas unitarias.

La aplicación expone API REST en `http://localhost:4000` y el frontend en `http://localhost:5173`.
