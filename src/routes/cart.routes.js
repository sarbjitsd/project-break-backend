import { Router } from "express";
import {
  getCart,
  addItem,
  removeItem,
  checkout,
  createCheckoutSession,
} from "../controllers/cart.controller.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";

const router = Router();

router.use(authMiddleware); // todo el carrito requiere estar logueado

/**
 * @openapi
 * /api/cart:
 *   get:
 *     tags: [Cart]
 *     summary: Obtener el carrito activo del usuario
 *     responses:
 *       200: { description: Carrito actual }
 */
router.get("/", getCart);

/**
 * @openapi
 * /api/cart/items:
 *   post:
 *     tags: [Cart]
 *     summary: Añadir un producto al carrito
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [productId]
 *             properties:
 *               productId: { type: integer }
 *               quantity: { type: integer }
 *     responses:
 *       201: { description: Item añadido }
 */
router.post("/items", addItem);

/**
 * @openapi
 * /api/cart/items/{itemId}:
 *   delete:
 *     tags: [Cart]
 *     summary: Eliminar un item del carrito
 *     responses:
 *       200: { description: Item eliminado }
 */
router.delete("/items/:itemId", removeItem);

/**
 * @openapi
 * /api/cart/checkout:
 *   post:
 *     tags: [Cart]
 *     summary: Confirmar compra (crea pedido, cierra carrito)
 *     responses:
 *       201: { description: Pedido creado }
 *       400: { description: Carrito vacío }
 */
router.post("/checkout", checkout);

/**
 * @openapi
 * /api/cart/checkout-session:
 *   post:
 *     tags: [Cart]
 *     summary: Crear una sesión de pago de Stripe a partir del carrito (modo test)
 *     responses:
 *       200: { description: URL de la sesión de Stripe }
 *       400: { description: Carrito vacío }
 */
router.post("/checkout-session", createCheckoutSession);

export default router;
