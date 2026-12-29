import request from "supertest";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { app } from "../../app.js";
import * as service from "./doctor.service.js";
import * as storage from "../../shared/services/imageStorage.js";

vi.mock("./doctor.service.js", () => ({
  listDoctors: vi.fn(),
  getDoctorById: vi.fn(),
  createDoctor: vi.fn(),
  updateDoctor: vi.fn(),
  deleteDoctor: vi.fn(),
  setDoctorAvatar: vi.fn(),
}));

vi.mock("../../shared/services/imageStorage.js", () => ({
  uploadImage: vi.fn(),
  deleteImage: vi.fn(),
}));

const id = "507f1f77bcf86cd799439011";
const url = `/api/doctors/${id}/avatar`;
const png = { filename: "a.png", contentType: "image/png" };

describe("PUT /api/doctors/:id/avatar", () => {
  beforeEach(() => {
    vi.resetAllMocks();
    vi.spyOn(console, "error").mockImplementation(() => undefined);
  });

  it("returns 400 when no file is sent", async () => {
    const response = await request(app).put(url);

    expect(response.status).toBe(400);
  });

  it("rejects a non-image file", async () => {
    const response = await request(app)
      .put(url)
      .attach("avatar", Buffer.from("text"), {
        filename: "a.txt",
        contentType: "text/plain",
      });

    expect(response.status).toBe(400);
    expect(storage.uploadImage).not.toHaveBeenCalled();
  });

  it("uploads, saves and removes the old avatar", async () => {
    vi.mocked(service.getDoctorById).mockResolvedValue({
      id,
      avatar: { fileId: "old-file" },
    } as never);
    vi.mocked(storage.uploadImage).mockResolvedValue({
      url: "https://ik.imagekit.io/test/new.png",
      fileId: "new-file",
    });
    vi.mocked(storage.deleteImage).mockResolvedValue(undefined);
    vi.mocked(service.setDoctorAvatar).mockResolvedValue({} as never);

    const response = await request(app)
      .put(url)
      .attach("avatar", Buffer.from("img"), png);

    expect(response.status).toBe(200);
    expect(response.body.avatar.url).toBe("https://ik.imagekit.io/test/new.png");
    expect(storage.deleteImage).toHaveBeenCalledWith("old-file");
  });

  it("deletes the new upload when saving fails", async () => {
    vi.mocked(service.getDoctorById).mockResolvedValue({ id } as never);
    vi.mocked(storage.uploadImage).mockResolvedValue({
      url: "https://ik.imagekit.io/test/new.png",
      fileId: "new-file",
    });
    vi.mocked(storage.deleteImage).mockResolvedValue(undefined);
    vi.mocked(service.setDoctorAvatar).mockRejectedValue(new Error("db down"));

    const response = await request(app)
      .put(url)
      .attach("avatar", Buffer.from("img"), png);

    expect(response.status).toBe(500);
    expect(storage.deleteImage).toHaveBeenCalledWith("new-file");
  });
});