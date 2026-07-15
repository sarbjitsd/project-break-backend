import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const hashedPassword = await bcrypt.hash("Admin123!", 10);

  const admin = await prisma.user.upsert({
    where: { email: "admin@thebridge.com" },
    update: {},
    create: {
      email: "admin@thebridge.com",
      password: hashedPassword,
      name: "Admin",
      role: "ADMIN",
    },
  });

  const products = [
    { name: "Camiseta básica", description: "100% algodón", price: 19.99, stock: 50, imageUrl: null },
    { name: "Sudadera con capucha", description: "Unisex, talla estándar", price: 39.99, stock: 30, imageUrl: null },
    { name: "Zapatillas urbanas", description: "Cómodas para el día a día", price: 59.99, stock: 20, imageUrl: null },
  ];

  for (const p of products) {
    await prisma.product.create({ data: p });
  }

  console.log("Seed completado. Usuario admin:", admin.email, "/ password: Admin123!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
