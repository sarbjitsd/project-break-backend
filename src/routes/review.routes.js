import { Router } from "express";
import { getReviews, createReview } from "../controllers/review.controller.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";

// mergeParams para poder leer :id (productId) cuando se monta bajo /api/products/:id/reviews
const router = Router({ mergeParams: true });

/**
 * @openapi
 * /api/products/{id}/reviews:
 *   get:
 *     tags: [Reviews]
 *     summary: Listar reviews de un producto
 *     responses:
 *       200: { description: Lista de reviews }
 */
router.get("/", getReviews);

/**
 * @openapi
 * /api/products/{id}/reviews:
 *   post:
 *     tags: [Reviews]
 *     summary: Crear una review para un producto (requiere login)
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [rating]
 *             properties:
 *               rating: { type: integer, minimum: 1, maximum: 5 }
 *               comment: { type: string }
 *     responses:
 *       201: { description: Review creada }
 */
router.post("/", authMiddleware, createReview);

export default router;
