import Review from "../models/Review.model.js";
import prisma from "../config/database.js";

export async function getReviewsByProduct(productId) {
  return Review.find({ productId: Number(productId) }).sort({ createdAt: -1 });
}

export async function createReview(productId, user, { rating, comment }) {
  const product = await prisma.product.findUnique({ where: { id: Number(productId) } });
  if (!product) {
    const err = new Error("Producto no encontrado");
    err.status = 404;
    throw err;
  }

  return Review.create({
    productId: Number(productId),
    userId: user.id,
    userName: user.name || user.email,
    rating,
    comment,
  });
}
