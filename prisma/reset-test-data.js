import "dotenv/config";
import prisma from "../src/config/database.js";
import { connectMongo } from "../src/config/mongo.js";
import mongoose from "mongoose";
import Review from "../src/models/Review.model.js";
import Wishlist from "../src/models/Wishlist.model.js";

// Borra todos los datos transaccionales de prueba (usuarios, carritos, pedidos,
// reviews, wishlist) mantiene el catálogo de PRODUCTOS intacto.
// Uso: npm run reset:test-data

async function resetPostgres() {
  // Orden importante por las foreign keys: primero los "hijos", luego los "padres"
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.cartItem.deleteMany();
  await prisma.cart.deleteMany();
  await prisma.user.deleteMany();
  console.log("Postgres: usuarios, carritos y pedidos de prueba eliminados (productos intactos)");
}

async function resetMongo() {
  await connectMongo();
  await Review.deleteMany({});
  await Wishlist.deleteMany({});
  console.log("MongoDB: reviews y wishlist de prueba eliminadas");
  await mongoose.disconnect();
}

async function main() {
  await resetPostgres();
  await resetMongo();
  await prisma.$disconnect();
  console.log("\nListo. Puedes ejecutar 'npm run seed' otra vez si quieres datos de ejemplo limpios.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
