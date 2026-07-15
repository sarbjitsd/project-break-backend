import { Router } from "express";
import {
  getProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct,
} from "../controllers/product.controller.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import { requireRole } from "../middlewares/requireRole.js";
import { uploadImage } from "../middlewares/upload.middleware.js";

const router = Router();

/**
 * @openapi
 * /api/products:
 *   get:
 *     tags: [Products]
 *     summary: Listar productos (paginado, búsqueda opcional)
 *     parameters:
 *       - in: query
 *         name: page
 *         schema: { type: integer }
 *       - in: query
 *         name: limit
 *         schema: { type: integer }
 *       - in: query
 *         name: search
 *         schema: { type: string }
 *     responses:
 *       200: { description: Lista de productos }
 */
router.get("/", getProducts);

/**
 * @openapi
 * /api/products/{id}:
 *   get:
 *     tags: [Products]
 *     summary: Obtener un producto por id
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200: { description: Producto encontrado }
 *       404: { description: Producto no encontrado }
 */
router.get("/:id", getProduct);

/**
 * @openapi
 * /api/products:
 *   post:
 *     tags: [Products]
 *     summary: Crear producto (solo ADMIN). Acepta form-data con imagen opcional.
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required: [name, price]
 *             properties:
 *               name: { type: string }
 *               description: { type: string }
 *               price: { type: number }
 *               stock: { type: integer }
 *               image:
 *                 type: string
 *                 format: binary
 *     responses:
 *       201: { description: Producto creado }
 *       403: { description: Sin permisos }
 */
router.post("/", authMiddleware, requireRole("ADMIN"), uploadImage.single("image"), createProduct);

/**
 * @openapi
 * /api/products/{id}:
 *   put:
 *     tags: [Products]
 *     summary: Actualizar producto (solo ADMIN). Acepta form-data con imagen opcional para reemplazarla.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     requestBody:
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               name: { type: string }
 *               description: { type: string }
 *               price: { type: number }
 *               stock: { type: integer }
 *               image:
 *                 type: string
 *                 format: binary
 *     responses:
 *       200: { description: Producto actualizado }
 */
router.put("/:id", authMiddleware, requireRole("ADMIN"), uploadImage.single("image"), updateProduct);

/**
 * @openapi
 * /api/products/{id}:
 *   delete:
 *     tags: [Products]
 *     summary: Eliminar producto (solo ADMIN)
 *     responses:
 *       200: { description: Producto eliminado }
 */
router.delete("/:id", authMiddleware, requireRole("ADMIN"), deleteProduct);

export default router;
