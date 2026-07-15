import swaggerJsdoc from "swagger-jsdoc";

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "E-commerce Backend API",
      version: "1.0.0",
      description: "API React-ready — autenticación, productos, carrito, reviews y wishlist",
    },
    servers: [
      { url: "/", description: "Servidor actual" },
    ],
    components: {
      securitySchemes: {
        cookieAuth: { type: "apiKey", in: "cookie", name: "token" },
      },
    },
  },
  apis: ["./src/routes/*.js"], // lee las anotaciones @openapi de las rutas
};

export const swaggerSpec = swaggerJsdoc(options);
