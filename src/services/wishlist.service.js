import Wishlist from "../models/Wishlist.model.js";
import prisma from "../config/database.js";

async function getOrCreateWishlist(userId) {
  let wishlist = await Wishlist.findOne({ userId });
  if (!wishlist) {
    wishlist = await Wishlist.create({ userId, productIds: [] });
  }
  return wishlist;
}

export async function getWishlist(userId) {
  return getOrCreateWishlist(userId);
}

export async function addToWishlist(userId, productId) {
  const product = await prisma.product.findUnique({ where: { id: Number(productId) } });
  if (!product) {
    const err = new Error("Producto no encontrado");
    err.status = 404;
    throw err;
  }

  const wishlist = await getOrCreateWishlist(userId);

  if (!wishlist.productIds.includes(Number(productId))) {
    wishlist.productIds.push(Number(productId));
    await wishlist.save();
  }

  return wishlist;
}

export async function removeFromWishlist(userId, productId) {
  const wishlist = await getOrCreateWishlist(userId);
  wishlist.productIds = wishlist.productIds.filter((id) => id !== Number(productId));
  await wishlist.save();
  return wishlist;
}
