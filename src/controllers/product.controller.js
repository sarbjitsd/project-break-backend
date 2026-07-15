import * as productService from "../services/product.service.js";
import {
  uploadBufferToCloudinary,
  deleteFromCloudinary,
  extractPublicIdFromUrl,
} from "../services/upload.service.js";
import { ok, created, asyncHandler } from "../utils/response.js";

export const getProducts = asyncHandler(async (req, res) => {
  const { page, limit, search } = req.query;
  const result = await productService.listProducts({ page, limit, search });
  return ok(res, result);
});

export const getProduct = asyncHandler(async (req, res) => {
  const product = await productService.getProductById(req.params.id);
  return ok(res, product);
});

export const createProduct = asyncHandler(async (req, res) => {
  const { name, description, price, stock } = req.body;

  if (!name || price === undefined) {
    return res.status(400).json({ success: false, error: "name y price son obligatorios" });
  }

  // Si la petición viene como multipart/form-data con un archivo "image", lo subimos a Cloudinary
  let imageUrl = null;
  if (req.file) {
    const result = await uploadBufferToCloudinary(req.file.buffer);
    imageUrl = result.secure_url;
  }

  const product = await productService.createProduct({
    name,
    description,
    price: Number(price),
    stock: stock !== undefined ? Number(stock) : undefined,
    imageUrl,
  });
  return created(res, product);
});

export const updateProduct = asyncHandler(async (req, res) => {
  const data = { ...req.body };
  if (data.price !== undefined) data.price = Number(data.price);
  if (data.stock !== undefined) data.stock = Number(data.stock);

  if (req.file) {
    const existing = await productService.getProductById(req.params.id); // 404 si no existe
    if (existing.imageUrl) {
      await deleteFromCloudinary(extractPublicIdFromUrl(existing.imageUrl));
    }
    const result = await uploadBufferToCloudinary(req.file.buffer);
    data.imageUrl = result.secure_url;
  }

  const product = await productService.updateProduct(req.params.id, data);
  return ok(res, product);
});

export const deleteProduct = asyncHandler(async (req, res) => {
  await productService.deleteProduct(req.params.id);
  return ok(res, { message: "Producto eliminado" });
});
