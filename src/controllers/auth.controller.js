import * as authService from "../services/auth.service.js";
import { ok, created, asyncHandler } from "../utils/response.js";
import { setAuthCookie, clearAuthCookie } from "../utils/token.js";

export const register = asyncHandler(async (req, res) => {
  const { email, password, name } = req.body;

  if (!email || !password) {
    return res.status(400).json({ success: false, error: "email y password son obligatorios" });
  }

  const { user, token } = await authService.registerUser({ email, password, name });
  setAuthCookie(res, token);
  return created(res, user);
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ success: false, error: "email y password son obligatorios" });
  }

  const { user, token } = await authService.loginUser({ email, password });
  setAuthCookie(res, token);
  return ok(res, user);
});

export const logout = asyncHandler(async (req, res) => {
  clearAuthCookie(res);
  return ok(res, { message: "Sesión cerrada" });
});

export const me = asyncHandler(async (req, res) => {
  const user = await authService.getUserById(req.user.id);
  return ok(res, user);
});
