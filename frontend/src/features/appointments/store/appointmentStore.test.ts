// @vitest-environment jsdom
import { beforeEach, describe, expect, it } from "vitest";
import type { BookingFormData } from "../schemas/bookingSchema";
import { getAvailableSlots } from "../utils/availability";
import { useAppointmentStore } from "./appointmentStore";

const bookingData: BookingFormData = {
  patientName: "Ali Rezaei",
  phone: "09123456789",
  doctorId: "d1",
  date: "2099-01-01",
  time: "10:00",
};

describe("appointmentStore", () => {
  beforeEach(() => {
    useAppointmentStore.setState({ appointments: [] });
  });

  it("adds an appointment with an id and booked status", () => {
    useAppointmentStore.getState().addAppointment(bookingData);

    const [appointment] = useAppointmentStore.getState().appointments;

    expect(appointment.status).toBe("booked");
    expect(appointment.id).toBeTruthy();
    expect(appointment.time).toBe("10:00");
  });

  it("marks an appointment as cancelled without deleting it", () => {
    useAppointmentStore.getState().addAppointment(bookingData);
    const { id } = useAppointmentStore.getState().appointments[0];

    useAppointmentStore.getState().cancelAppointment(id);

    const { appointments } = useAppointmentStore.getState();
    expect(appointments).toHaveLength(1);
    expect(appointments[0].status).toBe("cancelled");
  });

  it("cancels only the selected appointment", () => {
    useAppointmentStore.getState().addAppointment(bookingData);
    useAppointmentStore.getState().addAppointment({ ...bookingData, time: "11:00" });
    const [first, second] = useAppointmentStore.getState().appointments;

    useAppointmentStore.getState().cancelAppointment(first.id);

    const result = useAppointmentStore.getState().appointments;
    expect(result.find((a) => a.id === first.id)?.status).toBe("cancelled");
    expect(result.find((a) => a.id === second.id)?.status).toBe("booked");
  });

  it("frees the time slot after cancelling", () => {
    useAppointmentStore.getState().addAppointment(bookingData);
    const { appointments } = useAppointmentStore.getState();

    expect(getAvailableSlots(appointments, "d1", "2099-01-01")).not.toContain("10:00");

    useAppointmentStore.getState().cancelAppointment(appointments[0].id);

    const after = useAppointmentStore.getState().appointments;
    expect(getAvailableSlots(after, "d1", "2099-01-01")).toContain("10:00");
  });
});