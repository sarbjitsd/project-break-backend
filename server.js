import "dotenv/config";
import app from "./src/app.js";
import { connectMongo } from "./src/config/mongo.js";
import prisma from "./src/config/database.js";

const PORT = process.env.PORT || 3000;

async function start() {
  try {
    // Verifica conexión a Postgres (Supabase) vía Prisma
    await prisma.$connect();
    console.log("PostgreSQL (Supabase) conectado");

    // Conecta a MongoDB (Atlas)
    await connectMongo();

    app.listen(PORT, () => {
      console.log(`Servidor corriendo en http://localhost:${PORT}`);
      console.log(`Documentación Swagger en http://localhost:${PORT}/api/docs`);
    });
  } catch (err) {
    console.error("Error al arrancar el servidor:", err);
    process.exit(1);
  }
}

start();
