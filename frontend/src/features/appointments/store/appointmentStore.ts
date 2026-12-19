import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Appointment } from "../types";
import type { BookingFormData } from "../schemas/bookingSchema";

interface AppointmentState {
  appointments: Appointment[];
  addAppointment: (data: BookingFormData) => void;
  cancelAppointment: (id: string) => void;
}

export const useAppointmentStore = create<AppointmentState>()(
  persist(
    (set) => ({
      appointments: [],

      addAppointment: (data) =>
        set((state) => ({
          appointments: [
            ...state.appointments,
            { ...data, id: crypto.randomUUID(), status: "booked" },
          ],
        })),

      cancelAppointment: (id) => {
        set((state) => ({
          appointments: state.appointments.map((appointment) =>
            appointment.id === id
              ? { ...appointment, status: "cancelled" }
              : appointment,
          ),
        }));
      },
    }),
    { name: "dentcare-appointments" },
  ),
);
