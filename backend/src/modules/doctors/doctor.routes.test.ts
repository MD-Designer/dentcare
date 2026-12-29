import request from "supertest";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { app } from "../../app.js";
import * as service from "./doctor.service.js";

vi.mock("./doctor.service.js", () => ({
  listDoctors: vi.fn(),
  getDoctorById: vi.fn(),
  createDoctor: vi.fn(),
  updateDoctor: vi.fn(),
  deleteDoctor: vi.fn(),
}));

const validId = "507f1f77bcf86cd799439011";
const newDoctor = { name: "Dr. Test User", specialty: "Surgeon", rating: 4.5 };

describe("doctors API", () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  describe("read", () => {
    it("GET / returns the list", async () => {
      vi.mocked(service.listDoctors).mockResolvedValue([
        { id: "1", name: "Dr. Sara Ahmadi" },
      ] as never);

      const response = await request(app).get("/api/doctors");

      expect(response.status).toBe(200);
      expect(response.body).toHaveLength(1);
    });

    it("GET /:id returns 404 for an invalid id", async () => {
      const response = await request(app).get("/api/doctors/abc");

      expect(response.status).toBe(404);
    });

    it("GET /:id returns 404 when not found", async () => {
      vi.mocked(service.getDoctorById).mockResolvedValue(null as never);

      const response = await request(app).get(`/api/doctors/${validId}`);

      expect(response.status).toBe(404);
      expect(response.body).toEqual({ message: "Doctor not found" });
    });
  });

  describe("create", () => {
    it("POST / creates a doctor and returns 201", async () => {
      vi.mocked(service.createDoctor).mockResolvedValue({
        id: "1",
        ...newDoctor,
      } as never);

      const response = await request(app).post("/api/doctors").send(newDoctor);

      expect(response.status).toBe(201);
      expect(response.body.name).toBe(newDoctor.name);
    });

    it("POST / rejects invalid data with 400", async () => {
      const response = await request(app)
        .post("/api/doctors")
        .send({ name: "A" });

      expect(response.status).toBe(400);
      expect(service.createDoctor).not.toHaveBeenCalled();
    });

    it("POST / rejects a rating above 5", async () => {
      const response = await request(app)
        .post("/api/doctors")
        .send({ ...newDoctor, rating: 9 });

      expect(response.status).toBe(400);
    });
  });

  describe("update", () => {
    it("PATCH /:id updates a doctor", async () => {
      vi.mocked(service.updateDoctor).mockResolvedValue({
        id: validId,
        ...newDoctor,
        rating: 5,
      } as never);

      const response = await request(app)
        .patch(`/api/doctors/${validId}`)
        .send({ rating: 5 });

      expect(response.status).toBe(200);
      expect(response.body.rating).toBe(5);
    });

    it("PATCH /:id rejects an empty body", async () => {
      const response = await request(app)
        .patch(`/api/doctors/${validId}`)
        .send({});

      expect(response.status).toBe(400);
    });

    it("PATCH /:id returns 404 when not found", async () => {
      vi.mocked(service.updateDoctor).mockResolvedValue(null as never);

      const response = await request(app)
        .patch(`/api/doctors/${validId}`)
        .send({ rating: 4 });

      expect(response.status).toBe(404);
    });
  });

  describe("delete", () => {
    it("DELETE /:id returns 204", async () => {
      vi.mocked(service.deleteDoctor).mockResolvedValue({ id: validId } as never);

      const response = await request(app).delete(`/api/doctors/${validId}`);

      expect(response.status).toBe(204);
    });

    it("DELETE /:id returns 404 when not found", async () => {
      vi.mocked(service.deleteDoctor).mockResolvedValue(null as never);

      const response = await request(app).delete(`/api/doctors/${validId}`);

      expect(response.status).toBe(404);
    });
  });
});