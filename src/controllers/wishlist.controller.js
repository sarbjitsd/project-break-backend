import * as wishlistService from "../services/wishlist.service.js";
import { ok, created, asyncHandler } from "../utils/response.js";

export const getWishlist = asyncHandler(async (req, res) => {
  const wishlist = await wishlistService.getWishlist(req.user.id);
  return ok(res, wishlist);
});

export const addToWishlist = asyncHandler(async (req, res) => {
  const wishlist = await wishlistService.addToWishlist(req.user.id, req.params.productId);
  return created(res, wishlist);
});

export const removeFromWishlist = asyncHandler(async (req, res) => {
  const wishlist = await wishlistService.removeFromWishlist(req.user.id, req.params.productId);
  return ok(res, wishlist);
});
