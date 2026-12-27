import type { Doctor } from "../types";

export type SortBy = "rating" | "name";

export const ALL_SPECIALTIES = "all";

export interface DoctorFilterState {
  query: string;
  specialty: string;
  sortBy: SortBy;
}

export const filterDoctors = (
  doctors: Doctor[],
  filters: DoctorFilterState,
): Doctor[] => {
  const query = filters.query.trim().toLowerCase();

  return doctors
    .filter((doctor) => doctor.name.toLowerCase().includes(query))
    .filter(
      (doctor) =>
        filters.specialty === ALL_SPECIALTIES ||
        doctor.specialty === filters.specialty,
    )
    .sort((a, b) =>
      filters.sortBy === "rating"
        ? b.rating - a.rating
        : a.name.localeCompare(b.name),
    );
};

export const getSpecialties = (doctors: Doctor[]): string[] => [
  ...new Set(doctors.map((doctor) => doctor.specialty)),
];