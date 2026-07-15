import { Router } from "express";
import { getWishlist, addToWishlist, removeFromWishlist } from "../controllers/wishlist.controller.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";

const router = Router();

router.use(authMiddleware); // toda la wishlist requiere login

/**
 * @openapi
 * /api/wishlist:
 *   get:
 *     tags: [Wishlist]
 *     summary: Obtener la wishlist del usuario
 *     responses:
 *       200: { description: Wishlist actual }
 */
router.get("/", getWishlist);

/**
 * @openapi
 * /api/wishlist/{productId}:
 *   post:
 *     tags: [Wishlist]
 *     summary: Añadir un producto a la wishlist
 *     responses:
 *       201: { description: Producto añadido }
 */
router.post("/:productId", addToWishlist);

/**
 * @openapi
 * /api/wishlist/{productId}:
 *   delete:
 *     tags: [Wishlist]
 *     summary: Quitar un producto de la wishlist
 *     responses:
 *       200: { description: Producto eliminado de la wishlist }
 */
router.delete("/:productId", removeFromWishlist);

export default router;
