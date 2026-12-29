import type { RequestHandler } from "express";
import { isValidObjectId } from "mongoose";
import { AppError } from "../../shared/errors/AppError.js";
import { createDoctor, deleteDoctor, getDoctorById, listDoctors, setDoctorAvatar, updateDoctor } from "./doctor.service.js";
import type { CreateDoctorInput, UpdateDoctorInput } from "./doctor.validation.js";
import { imageExtensions } from "../../shared/middleware/uploadImageFile.js";
import { deleteImage, uploadImage } from "../../shared/services/imageStorage.js";


const assertValidId = (id: string): void => {
  if (!isValidObjectId(id)) {
    throw new AppError("Doctor not found", 404);
  }
};

export const getDoctors: RequestHandler = async (_req, res) => {
  res.status(200).json(await listDoctors());
};

export const getDoctor: RequestHandler<{ id: string }> = async (req, res) => {
  assertValidId(req.params.id);

  if (!isValidObjectId(req.params.id)) {
    throw new AppError("Doctor not found", 404);
  }

  const doctor = await getDoctorById(req.params.id);

  if (!doctor) {
    throw new AppError("Doctor not found", 404);
  }

  res.status(200).json(doctor);
};

export const addDoctor: RequestHandler<
  object,
  unknown,
  CreateDoctorInput
> = async (req, res) => {
  const doctor = await createDoctor(req.body);
  res.status(201).json(doctor);
};

export const editDoctor: RequestHandler<
  { id: string },
  unknown,
  UpdateDoctorInput
> = async (req, res) => {
  assertValidId(req.params.id);

  const doctor = await updateDoctor(req.params.id, req.body);
  if (!doctor) throw new AppError("Doctor not found", 404);

  res.json(doctor);
};

export const uploadAvatar: RequestHandler<{ id: string }> = async (req, res) => {
  const { id } = req.params;
  assertValidId(id);

  if (!req.file) {
    throw new AppError("Avatar image is required", 400);
  }

  const doctor = await getDoctorById(id);
  if (!doctor) throw new AppError("Doctor not found", 404);

  const extension = imageExtensions[req.file.mimetype];
  const uploaded = await uploadImage(
    req.file.buffer,
    `doctor-${id}${extension}`,
    "/doctors",
  );

  try {
    await setDoctorAvatar(id, uploaded);
  } catch (error) {
    await deleteImage(uploaded.fileId).catch(() => undefined);
    throw error;
  }

  const oldFileId = doctor.avatar?.fileId;
  if (oldFileId) {
    await deleteImage(oldFileId).catch((error) =>
      console.error("Failed to delete old avatar", error),
    );
  }

  res.json({ avatar: { url: uploaded.url } });
};

export const removeDoctor: RequestHandler<{ id: string }> = async (
  req,
  res,
) => {
  assertValidId(req.params.id);

  const doctor = await deleteDoctor(req.params.id);
  if (!doctor) throw new AppError("Doctor not found", 404);

  const fileId = doctor.avatar?.fileId;
if (fileId) {
  await deleteImage(fileId).catch((error) =>
    console.error("Failed to delete avatar", error),
  );
}

  res.status(204).send();
};
