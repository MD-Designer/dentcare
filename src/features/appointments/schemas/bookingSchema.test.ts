import { describe, expect, it } from "vitest";
import { bookingSchema } from "./bookingSchema";

const validData = {
  patientName: "Ali Rezaei",
  phone: "09123456789",
  doctorId: "d1",
  date: "2099-01-01",
  time: "10:30",
};

describe("bookingSchema", () => {
  it("accepts valid data", () => {
    expect(bookingSchema.safeParse(validData).success).toBe(true);
  });

  it("rejects a short name", () => {
    const result = bookingSchema.safeParse({ ...validData, patientName: "A1" });

    expect(result.success).toBe(false);
  });

  it("rejects a past date", () => {
    const result = bookingSchema.safeParse({
      ...validData,
      date: "2020-01-01",
    });

    expect(result.success).toBe(false);
  });

  it("rejects an invalid phone", () => {
    const result = bookingSchema.safeParse({ ...validData, phone: "12ab" });

    expect(result.success).toBe(false);
  });
});
