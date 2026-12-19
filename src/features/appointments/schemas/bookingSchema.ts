import { z } from "zod";

export const bookingSchema = z.object({
  patientName: z.string().trim().min(4, "Name must be at least 4 characters"),
  phone: z.string().regex(/^\d{10,12}$/, "Phone must contain 10 to 12 digits"),

  doctorId: z.string().min(1, "Please select a doctor"),
  date: z
    .string()
    .min(1, "Please select a date")
    .refine((value) => {
      const selectedDate = new Date(`${value}T00:00:00`);
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      return !Number.isNaN(selectedDate.getTime()) && selectedDate >= today;
    }, "Date cannot be in the past"),
  time: z
    .string()
    .regex(/^([01]\d|2[0-3]):[0-5]\d$/, "Time must be in HH:mm format"),
});

export type BookingFormData = z.infer<typeof bookingSchema>;
