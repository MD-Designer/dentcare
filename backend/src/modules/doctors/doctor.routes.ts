import { Router } from "express";
import { uploadImageFile } from "../../shared/middleware/uploadImageFile.js";
import { validateBody } from "../../shared/middleware/validateBody.js";
import {
  addDoctor,
  editDoctor,
  getDoctor,
  getDoctors,
  removeDoctor,
  uploadAvatar,
} from "./doctor.controller.js";
import {
  createDoctorSchema,
  updateDoctorSchema,
} from "./doctor.validation.js";

export const doctorRoutes = Router();

doctorRoutes.get("/", getDoctors);
doctorRoutes.get("/:id", getDoctor);
doctorRoutes.post("/", validateBody(createDoctorSchema), addDoctor);
doctorRoutes.patch("/:id", validateBody(updateDoctorSchema), editDoctor);
doctorRoutes.delete("/:id", removeDoctor);
doctorRoutes.put("/:id/avatar", uploadImageFile.single("avatar"), uploadAvatar);