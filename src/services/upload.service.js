import streamifier from "streamifier";
import cloudinary from "../config/cloudinary.js";

// Sube un buffer de imagen a Cloudinary usando un stream (sin guardar en disco)
export function uploadBufferToCloudinary(buffer, folder = "ecommerce/products") {
  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      { folder, resource_type: "image" },
      (error, result) => {
        if (error) return reject(error);
        resolve(result); // result.secure_url, result.public_id, etc.
      }
    );
    streamifier.createReadStream(buffer).pipe(uploadStream);
  });
}

// Borra una imagen de Cloudinary a partir de su public_id
export async function deleteFromCloudinary(publicId) {
  if (!publicId) return;
  await cloudinary.uploader.destroy(publicId);
}

// Extrae el public_id (incluida la carpeta) a partir de una secure_url de Cloudinary
export function extractPublicIdFromUrl(url) {
  if (!url || !url.includes("/upload/")) return null;
  const afterUpload = url.split("/upload/")[1]; // v123456/ecommerce/products/abc123.jpg
  const withoutVersion = afterUpload.replace(/^v\d+\//, ""); // ecommerce/products/abc123.jpg
  return withoutVersion.replace(/\.[^/.]+$/, ""); // quita la extensión
}
