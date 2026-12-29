import { z } from "zod";

export const createDoctorSchema = z.object({
  name: z.string().trim().min(3, "Name must be at least 3 characters").max(80),
  specialty: z.string().trim().min(2, "Specialty is required").max(60),
  rating: z.number().min(0).max(5).optional(),
});

export const updateDoctorSchema = createDoctorSchema
  .partial()
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field is required",
  });

export type CreateDoctorInput = z.infer<typeof createDoctorSchema>;
export type UpdateDoctorInput = z.infer<typeof updateDoctorSchema>;