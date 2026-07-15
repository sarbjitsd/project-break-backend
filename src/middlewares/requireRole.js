import { fail } from "../utils/response.js";

// Uso: requireRole("ADMIN") — debe ir siempre después de authMiddleware
export function requireRole(...roles) {
  return (req, res, next) => {
    if (!req.user) {
      return fail(res, "No autenticado", 401);
    }
    if (!roles.includes(req.user.role)) {
      return fail(res, "No tienes permisos para esta acción", 403);
    }
    next();
  };
}
