import multer from "multer";

// Guardamos el archivo en memoria (buffer), no en disco — lo subimos directo a Cloudinary
const storage = multer.memoryStorage();

function fileFilter(req, file, cb) {
  const allowed = ["image/jpeg", "image/png", "image/webp", "image/avif"];
  if (!allowed.includes(file.mimetype)) {
    return cb(new Error("Formato de imagen no soportado (usa JPG, PNG, WEBP o AVIF)"));
  }
  cb(null, true);
}

export const uploadImage = multer({
  storage,
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB máximo
});
