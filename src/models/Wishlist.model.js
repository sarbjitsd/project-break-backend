import mongoose from "mongoose";

// Un documento de wishlist por usuario, con un array de productIds
const wishlistSchema = new mongoose.Schema(
  {
    userId: {
      type: Number, // referencia al id de User en Postgres
      required: true,
      unique: true,
      index: true,
    },
    productIds: {
      type: [Number],
      default: [],
    },
  },
  { timestamps: true }
);

export default mongoose.model("Wishlist", wishlistSchema);
