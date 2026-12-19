import type { Appointment } from "../types";

export const allSlots = [
  "09:00", "09:30", "10:00", "10:30", "11:00", "11:30",
  "14:00", "14:30", "15:00", "15:30", "16:00", "16:30",
];

export const getAvailableSlots = (
  appointments: Appointment[],
  doctorId: string,
  date: string,
): string[] => {
  const bookedTimes = appointments
    .filter(
      (appointment) =>
        appointment.doctorId === doctorId &&
        appointment.date === date &&
        appointment.status === "booked",
    )
    .map((appointment) => appointment.time);

  return allSlots.filter((slot) => !bookedTimes.includes(slot));
};