import { DoctorModel } from "./doctor.model.js";
import type {
  CreateDoctorInput,
  UpdateDoctorInput,
} from "./doctor.validation.js";

export const listDoctors = () => DoctorModel.find().sort({ rating: -1 });

export const getDoctorById = (id: string) => DoctorModel.findById(id);

export const setDoctorAvatar = (
  id: string,
  avatar: { url: string; fileId: string },
) => DoctorModel.findByIdAndUpdate(id, { avatar }, { new: true });

export const createDoctor = (data: CreateDoctorInput) =>
  DoctorModel.create(data);

export const updateDoctor = (id: string, data: UpdateDoctorInput) =>
  DoctorModel.findByIdAndUpdate(id, data, { new: true, runValidators: true });

export const deleteDoctor = (id: string) => DoctorModel.findByIdAndDelete(id);
