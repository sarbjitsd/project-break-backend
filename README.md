# E-commerce Backend — React Ready

Express + Prisma (PostgreSQL/Supabase) + Mongoose (MongoDB/Atlas). Auth JWT por cookie, roles, productos, carrito, checkout, reviews, wishlist, subida de imágenes (Cloudinary), CORS, Swagger.

## Setup

```bash
npm install
cp .env.example .env   # rellenar con tus credenciales (Supabase, Mongo, Cloudinary, JWT_SECRET)
npm run prisma:migrate # crea las tablas en Supabase
npm run seed            # opcional: admin@thebridge.com / Admin123! + productos de ejemplo
npm run dev
```

- API: `http://localhost:3000`
- Swagger: `http://localhost:3000/api/docs`
- Healthcheck: `http://localhost:3000/api/health`

## Scripts

| Comando | Qué hace |
|---|---|
| `npm run dev` | Arranca en desarrollo (nodemon) |
| `npm run prisma:migrate` | Crea/actualiza tablas en Supabase |
| `npm run seed` | Carga datos de ejemplo |
| `npm run reset:test-data` | Limpia usuarios/carritos/pedidos de prueba (mantiene productos) |
| `npm test` | Tests con Supertest |

## Deploy (Render)

Build: `npm install && npx prisma generate` · Start: `npm start` · Variables de entorno: las mismas del `.env`. Cada `git push` redespliega solo.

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
| POST | /api/cart/checkout | ✅ | Confirmar compra |