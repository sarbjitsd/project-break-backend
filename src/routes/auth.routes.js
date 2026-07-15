import { Router } from "express";
import { register, login, logout, me } from "../controllers/auth.controller.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";

const router = Router();

/**
 * @openapi
 * /api/auth/register:
 *   post:
 *     tags: [Auth]
 *     summary: Registrar un nuevo usuario
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [email, password]
 *             properties:
 *               email: { type: string }
 *               password: { type: string }
 *               name: { type: string }
 *     responses:
 *       201: { description: Usuario creado }
 *       409: { description: Email ya registrado }
 */
router.post("/register", register);

/**
 * @openapi
 * /api/auth/login:
 *   post:
 *     tags: [Auth]
 *     summary: Iniciar sesión
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [email, password]
 *             properties:
 *               email: { type: string }
 *               password: { type: string }
 *     responses:
 *       200: { description: Login correcto, cookie JWT seteada }
 *       401: { description: Credenciales inválidas }
 */
router.post("/login", login);

/**
 * @openapi
 * /api/auth/logout:
 *   post:
 *     tags: [Auth]
 *     summary: Cerrar sesión
 *     responses:
 *       200: { description: Sesión cerrada }
 */
router.post("/logout", logout);

export default router;

// Ruta /api/me montada aparte en app.js (fuera del prefijo /api/auth)
export const meRouter = Router();
/**
 * @openapi
 * /api/me:
 *   get:
 *     tags: [Auth]
 *     summary: Obtener el usuario autenticado
 *     responses:
 *       200: { description: Datos del usuario }
 *       401: { description: No autenticado }
 */
meRouter.get("/me", authMiddleware, me);
