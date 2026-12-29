import { Schema, model } from "mongoose";
import type { IDoctor } from "./doctor.types.js";

const doctorSchema = new Schema<IDoctor>(
  {
    name: { type: String, required: true, trim: true },
    specialty: { type: String, required: true, trim: true },
    rating: { type: Number, min: 0, max: 5, default: 0 },
    avatar: {
      url: { type: String },
      fileId: { type: String },
    },
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
      versionKey: false,
      transform: (_doc, ret) => {
        const json = ret as { _id?: unknown; avatar?: { fileId?: string } };
        delete json._id;
        if (json.avatar) delete json.avatar.fileId;
        return ret;
      },
    },
  },
);

export const DoctorModel = model<IDoctor>("Doctor", doctorSchema);