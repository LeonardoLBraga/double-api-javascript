import request from "supertest";
import { describe, it, expect } from "vitest";
import app from "../index.js";

describe("GET /dobrar/:numero", () => {
  it("Deve dobrar um número válido", async () => {
    const res = await request(app).get("/dobrar/5");
    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual({ numero: 5, resultado: 10 });
  });

  it("Deve retornar 400 se não for número", async () => {
    const res = await request(app).get("/dobrar/abc");
    expect(res.statusCode).toBe(400);
    expect(res.body).toHaveProperty("error");
  });
});
