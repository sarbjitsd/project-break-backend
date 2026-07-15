import "dotenv/config";
import request from "supertest";
import app from "../src/app.js";

describe("GET /api/products", () => {
  it("responde 200 y success:true", async () => {
    const res = await request(app).get("/api/products");
    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
  });
});

describe("GET /api/health", () => {
  it("confirma que el servidor está vivo", async () => {
    const res = await request(app).get("/api/health");
    expect(res.statusCode).toBe(200);
    expect(res.body.data.status).toBe("ok");
  });
});
