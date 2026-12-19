import type { BookingFormData } from "../schemas/bookingSchema";

export interface Service {
  id: string;
  name: string;
  price: number;
}

export type AppointmentStatus = "booked" | "cancelled";

export type Appointment = BookingFormData & {
  id: string;
  status: AppointmentStatus;
};
