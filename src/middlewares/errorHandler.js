import multer from "multer";
import { fail } from "../utils/response.js";

// Middleware de errores: siempre al final de app.use(...)
// eslint-disable-next-line no-unused-vars
export function errorHandler(err, req, res, next) {
  console.error(err);

  // Errores de Multer (subida de imágenes)
  if (err instanceof multer.MulterError) {
    if (err.code === "LIMIT_FILE_SIZE") {
      return fail(res, "La imagen supera el tamaño máximo permitido (5MB)", 400);
    }
    return fail(res, `Error al subir el archivo: ${err.message}`, 400);
  }
  if (err.message?.includes("Formato de imagen no soportado")) {
    return fail(res, err.message, 400);
  }

  // Errores conocidos de Prisma (ej. violación de unique constraint)
  if (err.code === "P2002") {
    return fail(res, "El recurso ya existe (valor duplicado)", 409);
  }
  if (err.code === "P2025") {
    return fail(res, "Recurso no encontrado", 404);
  }

  const status = err.status || 500;
  const message = err.message || "Error interno del servidor";
  return fail(res, message, status);
}
