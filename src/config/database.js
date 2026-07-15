import { PrismaClient } from "@prisma/client";

// Cliente único de Prisma reutilizado en toda la app (evita agotar conexiones)
const prisma = new PrismaClient({
  log: process.env.NODE_ENV === "development" ? ["warn", "error"] : ["error"],
});

export default prisma;
