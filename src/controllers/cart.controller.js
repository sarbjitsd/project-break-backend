import * as cartService from "../services/cart.service.js";
import stripe from "../config/stripe.js";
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

// Crea una sesión de pago en Stripe a partir del carrito real del usuario
// (nunca nos fiamos de precios que pudiera mandar el frontend).
export const createCheckoutSession = asyncHandler(async (req, res) => {
  const cart = await cartService.getCart(req.user.id);

  if (cart.items.length === 0) {
    return res.status(400).json({ success: false, error: "El carrito está vacío" });
  }

  const session = await stripe.checkout.sessions.create({
    payment_method_types: ["card"],
    mode: "payment",
    line_items: cart.items.map((item) => ({
      price_data: {
        currency: "eur",
        product_data: { name: item.product.name },
        unit_amount: Math.round(Number(item.product.price) * 100), // Stripe usa céntimos
      },
      quantity: item.quantity,
    })),
    success_url: `${process.env.FRONTEND_URL}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${process.env.FRONTEND_URL}/cart`,
  });

  return ok(res, { url: session.url });
});
