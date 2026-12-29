import request from "supertest";
import { describe, expect, it } from "vitest";
import { app } from "../../app.js";

describe("errorHandler", () => {
  it("returns 400 for a malformed JSON body", async () => {
    const response = await request(app)
      .post("/api/doctors")
      .set("Content-Type", "application/json")
      .send("{bad json");

    expect(response.status).toBe(400);
    expect(response.body).toEqual({ message: "Invalid JSON body" });
  });

  it("returns 404 for an unknown route", async () => {
    const response = await request(app).get("/api/unknown");

    expect(response.status).toBe(404);
  });
});