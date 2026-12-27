import { motion } from "framer-motion";
import { ArrowUpRight, Star } from "lucide-react";
import type { Doctor } from "../types";

interface DoctorCardProps {
  doctor: Doctor;
  onBook: (doctorId: string) => void;
}

export const DoctorCard = ({ doctor, onBook }: DoctorCardProps) => {
  const initials = doctor.name
    .replace("Dr. ", "")
    .split(" ")
    .map((word) => word[0])
    .join("");

  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -8 }}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
      className="group relative flex flex-col overflow-hidden rounded-3xl border border-emerald-100 bg-white p-6 shadow-lg shadow-emerald-900/5 transition-shadow hover:shadow-2xl hover:shadow-emerald-900/10"
    >
      {/* Decorative glow */}
      <div className="pointer-events-none absolute -right-10 -top-10 size-32 rounded-full bg-emerald-100/60 blur-2xl transition-opacity group-hover:opacity-100" />

      <div className="relative flex items-center gap-4">
        <span className="flex size-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0B5145] to-[#073B32] text-xl font-bold text-[#A7E8C0] shadow-md shadow-emerald-900/20">
          {initials}
        </span>

        <div className="min-w-0">
          <h3 className="truncate font-semibold text-slate-900">
            {doctor.name}
          </h3>
          <p className="mt-0.5 text-sm text-slate-500">{doctor.specialty}</p>
        </div>
      </div>

      <div className="relative mt-5 flex items-center justify-between">
        <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
          Available this week
        </span>

        <span className="flex items-center gap-1 rounded-full bg-amber-50 px-3 py-1 text-sm font-semibold text-slate-800">
          <Star size={14} className="fill-amber-400 text-amber-400" />
          {doctor.rating}
        </span>
      </div>

      <button
        type="button"
        onClick={() => onBook(doctor.id)}
        className="group/btn relative mt-6 flex items-center justify-between rounded-full bg-[#073B32] py-2 pl-6 pr-2 text-sm font-bold text-[#A7E8C0] transition-colors hover:bg-[#0B5145]"
      >
        Book Appointment
        <span className="flex size-9 items-center justify-center rounded-full bg-[#A7E8C0] text-[#073B32] transition-transform group-hover/btn:rotate-45">
          <ArrowUpRight size={19} />
        </span>
      </button>
    </motion.li>
  );
};
