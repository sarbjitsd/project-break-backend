import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import swaggerUi from "swagger-ui-express";

import authRoutes, { meRouter } from "./routes/auth.routes.js";
import productRoutes from "./routes/product.routes.js";
import cartRoutes from "./routes/cart.routes.js";
import reviewRoutes from "./routes/review.routes.js";
import wishlistRoutes from "./routes/wishlist.routes.js";

import { errorHandler } from "./middlewares/errorHandler.js";
import { notFound } from "./middlewares/notFound.js";
import { swaggerSpec } from "./utils/swagger.js";

const app = express();

// --- Middlewares globales ---
app.use(
  cors({
    origin: process.env.CORS_ORIGIN?.split(",") || "http://localhost:5173",
    credentials: true, // imprescindible para que React pueda enviar/recibir la cookie del JWT
  })
);
app.use(express.json());
app.use(cookieParser());

// --- Documentación ---
app.get("/api/docs.json", (req, res) => res.json(swaggerSpec));
app.use("/api/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// --- Healthcheck ---
app.get("/api/health", (req, res) => res.json({ success: true, data: { status: "ok" } }));

// --- Rutas ---
app.use("/api/auth", authRoutes);
app.use("/api", meRouter); // expone /api/me
app.use("/api/products", productRoutes);
app.use("/api/products/:id/reviews", reviewRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/wishlist", wishlistRoutes);

// --- 404 y errores (siempre al final) ---
app.use(notFound);
app.use(errorHandler);

export default app;
