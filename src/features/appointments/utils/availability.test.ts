import { describe, expect, it } from "vitest";
import type { Appointment } from "../types";
import { allSlots, getAvailableSlots } from "./availability";

const booked: Appointment = {
  id: "1",
  patientName: "Ali Rezaei",
  phone: "09123456789",
  doctorId: "d1",
  date: "2099-01-01",
  time: "10:00",
  status: "booked",
};

describe("getAvailableSlots", () => {
  it("returns all slots when nothing is booked", () => {
    expect(getAvailableSlots([], "d1", "2099-01-01")).toEqual(allSlots);
  });

  it("removes a booked slot", () => {
    const result = getAvailableSlots([booked], "d1", "2099-01-01");

    expect(result).not.toContain("10:00");
  });

  it("keeps the slot for another doctor", () => {
    const result = getAvailableSlots([booked], "d2", "2099-01-01");

    expect(result).toContain("10:00");
  });

  it("frees the slot when the appointment is cancelled", () => {
    const cancelled: Appointment = { ...booked, status: "cancelled" };
    const result = getAvailableSlots([cancelled], "d1", "2099-01-01");

    expect(result).toContain("10:00");
  });
});