import { describe, expect, it } from "vitest";
import type { Doctor } from "../types";
import {
  ALL_SPECIALTIES,
  filterDoctors,
  getSpecialties,
  type DoctorFilterState,
} from "./filterDoctors";

const doctors: Doctor[] = [
  { id: "1", name: "Dr. Sara Ahmadi", specialty: "Orthodontist", rating: 4.9 },
  { id: "2", name: "Dr. Ali Karimi", specialty: "Endodontist", rating: 4.8 },
  { id: "3", name: "Dr. Neda Hosseini", specialty: "Orthodontist", rating: 4.7 },
];

const base: DoctorFilterState = {
  query: "",
  specialty: ALL_SPECIALTIES,
  sortBy: "rating",
};

describe("filterDoctors", () => {
  it("returns everyone sorted by rating with no filters", () => {
    const result = filterDoctors(doctors, base);

    expect(result.map((d) => d.id)).toEqual(["1", "2", "3"]);
  });

  it("searches by name ignoring case", () => {
    const result = filterDoctors(doctors, { ...base, query: "ALI" });

    expect(result.map((d) => d.id)).toEqual(["2"]);
  });

  it("filters by specialty", () => {
    const result = filterDoctors(doctors, { ...base, specialty: "Orthodontist" });

    expect(result).toHaveLength(2);
  });

  it("sorts by name", () => {
    const result = filterDoctors(doctors, { ...base, sortBy: "name" });

    expect(result[0].name).toBe("Dr. Ali Karimi");
  });

  it("does not change the original array", () => {
    filterDoctors(doctors, { ...base, sortBy: "name" });

    expect(doctors[0].id).toBe("1");
  });
});

describe("getSpecialties", () => {
  it("returns unique specialties", () => {
    expect(getSpecialties(doctors)).toEqual(["Orthodontist", "Endodontist"]);
  });
});