import * as cartService from "../services/cart.service.js";
import { ok, created, asyncHandler } from "../utils/response.js";

export const getCart = asyncHandler(async (req, res) => {
  const cart = await cartService.getCart(req.user.id);
  return ok(res, cart);
});

export const addItem = asyncHandler(async (req, res) => {
  const { productId, quantity } = req.body;

  if (!productId) {
    return res.status(400).json({ success: false, error: "productId es obligatorio" });
  }

  const cart = await cartService.addItemToCart(req.user.id, { productId, quantity });
  return created(res, cart);
});

export const removeItem = asyncHandler(async (req, res) => {
  const cart = await cartService.removeItemFromCart(req.user.id, req.params.itemId);
  return ok(res, cart);
});

export const checkout = asyncHandler(async (req, res) => {
  const order = await cartService.checkout(req.user.id);
  return created(res, order);
});
