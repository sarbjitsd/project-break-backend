import jwt from "jsonwebtoken";
import { fail } from "../utils/response.js";

export function authMiddleware(req, res, next) {
  const token = req.cookies?.token;

  if (!token) {
    return fail(res, "No autenticado", 401);
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // { id, email, role }
    next();
  } catch (err) {
    return fail(res, "Token inválido o expirado", 401);
  }
}
