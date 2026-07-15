import mongoose from "mongoose";
import dns from "dns";

// Fix - porblema con mongo (algunas redes bloqueaba o no resuelve bien)
dns.setServers(["8.8.8.8", "1.1.1.1"]);

export async function connectMongo() {
  const uri = process.env.MONGO_URI;

  if (!uri) {
    throw new Error("Falta la variable de entorno MONGO_URI");
  }

  mongoose.connection.on("connected", () => {
    console.log("MongoDB (Atlas) conectado");
  });

  mongoose.connection.on("error", (err) => {
    console.error("Error de conexión a MongoDB:", err.message);
  });

  await mongoose.connect(uri);
}
