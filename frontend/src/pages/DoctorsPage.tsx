import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { SearchX } from "lucide-react";
import {
  ALL_SPECIALTIES,
  DoctorFilters,
  DoctorList,
  doctors,
  filterDoctors,
  getSpecialties,
  type DoctorFilterState,
} from "@/features/doctors";

const initialFilters: DoctorFilterState = {
  query: "",
  specialty: ALL_SPECIALTIES,
  sortBy: "rating",
};

const DoctorsPage = () => {
  const navigate = useNavigate();
  const [filters, setFilters] = useState<DoctorFilterState>(initialFilters);

  const specialties = useMemo(() => getSpecialties(doctors), []);
  const visibleDoctors = useMemo(
    () => filterDoctors(doctors, filters),
    [filters],
  );

  return (
    <>
      <section className="bg-gradient-to-br from-[#073B32] via-[#0B5145] to-[#073B40]">
        <div className="mx-auto max-w-6xl px-6 py-14">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#A7E8C0]">
              Our team
            </span>
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-white md:text-5xl">
              Meet our doctors
            </h1>
            <p className="mt-4 max-w-xl text-emerald-50/70">
              Choose a specialist and book a free time in less than a minute.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-6 py-10">
        <DoctorFilters
          filters={filters}
          specialties={specialties}
          onChange={setFilters}
        />

        <p className="mt-8 mb-4 text-sm text-slate-500" aria-live="polite">
          {visibleDoctors.length}{" "}
          {visibleDoctors.length === 1 ? "doctor" : "doctors"} found
        </p>

        {visibleDoctors.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center rounded-3xl border border-dashed border-emerald-200 bg-emerald-50/40 px-6 py-16 text-center"
          >
            <SearchX size={44} className="text-emerald-400" />
            <h2 className="mt-4 text-lg font-bold text-slate-900">
              No doctors found
            </h2>
            <p className="mt-1 text-slate-500">
              Try a different name or specialty.
            </p>
            <button
              type="button"
              onClick={() => setFilters(initialFilters)}
              className="mt-6 rounded-full bg-[#073B32] px-6 py-2.5 text-sm font-medium text-[#A7E8C0] transition-colors hover:bg-[#0B5145]"
            >
              Clear filters
            </button>
          </motion.div>
        ) : (
          <DoctorList
            items={visibleDoctors}
            onBook={(id) => navigate(`/booking?doctorId=${id}`)}
          />
        )}
      </div>
    </>
  );
};

export default DoctorsPage;