import prisma from "../config/database.js";

export async function listProducts({ page = 1, limit = 20, search } = {}) {
  const skip = (page - 1) * limit;

  const where = search
    ? { name: { contains: search, mode: "insensitive" } }
    : {};

  const [items, total] = await Promise.all([
    prisma.product.findMany({ where, skip, take: Number(limit), orderBy: { id: "asc" } }),
    prisma.product.count({ where }),
  ]);

  return {
    items,
    pagination: { page: Number(page), limit: Number(limit), total, pages: Math.ceil(total / limit) },
  };
}

export async function getProductById(id) {
  const product = await prisma.product.findUnique({ where: { id: Number(id) } });
  if (!product) {
    const err = new Error("Producto no encontrado");
    err.status = 404;
    throw err;
  }
  return product;
}

export async function createProduct(data) {
  return prisma.product.create({ data });
}

export async function updateProduct(id, data) {
  await getProductById(id); // lanza 404 si no existe
  return prisma.product.update({ where: { id: Number(id) }, data });
}

export async function deleteProduct(id) {
  await getProductById(id); // lanza 404 si no existe
  await prisma.product.delete({ where: { id: Number(id) } });
}
