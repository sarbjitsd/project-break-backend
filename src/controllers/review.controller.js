import * as reviewService from "../services/review.service.js";
import { ok, created, asyncHandler } from "../utils/response.js";

export const getReviews = asyncHandler(async (req, res) => {
  const reviews = await reviewService.getReviewsByProduct(req.params.id);
  return ok(res, reviews);
});

export const createReview = asyncHandler(async (req, res) => {
  const { rating, comment } = req.body;

  if (!rating) {
    return res.status(400).json({ success: false, error: "rating es obligatorio" });
  }

  const review = await reviewService.createReview(req.params.id, req.user, { rating, comment });
  return created(res, review);
});
