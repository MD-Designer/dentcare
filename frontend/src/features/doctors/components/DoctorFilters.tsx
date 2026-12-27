import { Search } from "lucide-react";
import {
  ALL_SPECIALTIES,
  type DoctorFilterState,
  type SortBy,
} from "../utils/filterDoctors";

interface DoctorFiltersProps {
  filters: DoctorFilterState;
  specialties: string[];
  onChange: (filters: DoctorFilterState) => void;
}

export const DoctorFilters = ({
  filters,
  specialties,
  onChange,
}: DoctorFiltersProps) => {
  const options = [ALL_SPECIALTIES, ...specialties];

  return (
    <div className="space-y-4 rounded-3xl border border-emerald-100 bg-white p-5 shadow-lg shadow-emerald-900/5">
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <label htmlFor="doctor-search" className="sr-only">
            Search doctors by name
          </label>
          <Search
            size={18}
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            id="doctor-search"
            type="search"
            value={filters.query}
            onChange={(e) => onChange({ ...filters, query: e.target.value })}
            placeholder="Search by name..."
            className="w-full rounded-xl border border-slate-200 py-3 pl-11 pr-4 outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
          />
        </div>

        <div>
          <label htmlFor="doctor-sort" className="sr-only">
            Sort doctors
          </label>
          <select
            id="doctor-sort"
            value={filters.sortBy}
            onChange={(e) =>
              onChange({ ...filters, sortBy: e.target.value as SortBy })
            }
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100 sm:w-48"
          >
            <option value="rating">Top rated</option>
            <option value="name">Name (A–Z)</option>
          </select>
        </div>
      </div>

      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by specialty">
        {options.map((option) => {
          const active = filters.specialty === option;

          return (
            <button
              key={option}
              type="button"
              aria-pressed={active}
              onClick={() => onChange({ ...filters, specialty: option })}
              className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
                active
                  ? "border-[#073B32] bg-[#073B32] text-[#A7E8C0]"
                  : "border-slate-200 text-slate-600 hover:border-emerald-400 hover:text-emerald-700"
              }`}
            >
              {option === ALL_SPECIALTIES ? "All" : option}
            </button>
          );
        })}
      </div>
    </div>
  );
};