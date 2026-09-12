# E-commerce Backend — React Ready

Express + Prisma (PostgreSQL/Supabase) + Mongoose (MongoDB/Atlas). Auth JWT por cookie, roles,
productos, carrito, checkout, pagos con Stripe, reviews, wishlist, subida de imágenes
(Cloudinary), CORS, Swagger.

## Setup

```bash
npm install
cp .env.example .env   # rellenar con tus credenciales (ver tabla de abajo)
npm run prisma:migrate # crea las tablas en Supabase
npm run seed            # opcional: admin@thebridge.com / Admin123! + productos de ejemplo
npm run dev
```

- API: `http://localhost:3000`
- Swagger: `http://localhost:3000/api/docs`
- Healthcheck: `http://localhost:3000/api/health`

## Variables de entorno

Todas están documentadas en `.env.example`. Nunca se suben a git (`.env` está en `.gitignore`).

| Variable | Para qué |
|---|---|
| `DATABASE_URL` / `DIRECT_URL` | Conexión a Postgres (Supabase) vía Prisma. `DIRECT_URL` solo la usan las migraciones |
| `MONGO_URI` | Conexión a MongoDB Atlas (reviews, wishlist) |
| `CLOUDINARY_CLOUD_NAME` / `CLOUDINARY_API_KEY` / `CLOUDINARY_API_SECRET` | Subida de imágenes de producto |
| `STRIPE_SECRET_KEY` | Crear sesiones de pago (Stripe, modo test) — **nunca** va en el frontend |
| `STRIPE_PUBLIC_KEY` | Clave pública de Stripe (documentada por si se usa Stripe.js más adelante) |
| `JWT_SECRET` / `JWT_EXPIRES_IN` | Firma y expiración del token de sesión (va dentro de la cookie httpOnly) |
| `CORS_ORIGIN` | URL(s) del frontend permitidas (separadas por coma si hay varias) |
| `FRONTEND_URL` | URL del frontend usada para construir `success_url`/`cancel_url` de Stripe |
| `PORT` / `NODE_ENV` | Puerto del servidor y entorno (`production` activa cookies `secure`/`sameSite: none`) |

## Scripts

| Comando | Qué hace |
|---|---|
| `npm run dev` | Arranca en desarrollo (nodemon) |
| `npm run prisma:migrate` | Crea/actualiza tablas en Supabase |
| `npm run seed` | Carga datos de ejemplo |
| `npm run reset:test-data` | Limpia usuarios/carritos/pedidos de prueba (mantiene productos) |
| `npm test` | Tests con Supertest |

## Deploy (Render)

Build: `npm install && npx prisma generate` · Start: `npm start` · Variables de entorno: las
mismas del `.env`, con dos cambios para producción:

- `NODE_ENV=production` (activa cookies `secure` + `sameSite: none`, necesario para que
  funcionen entre dominios distintos: Netlify y Render)
- `CORS_ORIGIN` y `FRONTEND_URL` apuntando a la URL real de Netlify (no a `localhost:5173`)

Cada `git push` a `main` redespliega solo.

## Estructura

```
src/
├ config/        → Prisma (Postgres) y Mongoose (Mongo)
├ controllers/   → req/res, delegan en services
├ services/      → lógica de negocio
├ routes/        → endpoints + Swagger
├ middlewares/   → auth, roles, errores, upload
├ models/        → schemas Mongoose (Review, Wishlist)
├ utils/         → respuestas, JWT, swagger
└ app.js
server.js
prisma/          → schema, migraciones, seed
```

## Formato de respuesta

```json
{ "success": true, "data": {} }
{ "success": false, "error": "mensaje" }
```

## Endpoints

| Método | Ruta | Auth | Descripción |
|---|---|---|---|
| POST | /api/auth/register | - | Registro |
| POST | /api/auth/login | - | Login |
| POST | /api/auth/logout | - | Logout |
| GET | /api/me | ✅ | Usuario autenticado |
| GET | /api/products | - | Listar productos |
| GET | /api/products/:id | - | Detalle |
| POST | /api/products | ✅ ADMIN | Crear (form-data, `image` opcional) |
| PUT | /api/products/:id | ✅ ADMIN | Editar (form-data, `image` opcional) |
| DELETE | /api/products/:id | ✅ ADMIN | Eliminar |
| GET | /api/products/:id/reviews | - | Listar reviews |
| POST | /api/products/:id/reviews | ✅ | Crear review |
| GET | /api/wishlist | ✅ | Ver wishlist |
| POST | /api/wishlist/:productId | ✅ | Añadir |
| DELETE | /api/wishlist/:productId | ✅ | Quitar |
| GET | /api/cart | ✅ | Ver carrito |
| POST | /api/cart/items | ✅ | Añadir item |
| DELETE | /api/cart/items/:itemId | ✅ | Quitar item |
| POST | /api/cart/checkout | ✅ | Confirmar compra (crea el pedido directamente) |
| POST | /api/cart/checkout-session | ✅ | Crear sesión de pago Stripe (modo test) a partir del carrito |
