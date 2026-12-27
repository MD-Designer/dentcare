import { motion } from "motion/react";
import type { Doctor } from "../types";
import { Star } from "lucide-react";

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
      whileHover={{ y: -6 }}
      className="flex flex-col rounded-3xl border border-slate-200/70 bg-white p-6 shadow-lg shadow-slate-900/5"
    >
      <div className="flex items-center gap-4">
        <span className="flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500 to-teal-400 text-lg font-bold text-white">
          {initials}
        </span>
        <div>
          <h2 className="font-semibold text-slate-900">{doctor.name}</h2>
          <p className="text-sm text-slate-500">{doctor.specialty}</p>
        </div>
      </div>

      <p className="mt-5 flex items-center gap-1 text-sm font-medium">
        <Star size={16} className="fill-amber-400 text-amber-400" />
        {doctor.rating}
      </p>

      <button
        type="button"
        onClick={() => onBook(doctor.id)}
        className="mt-5 rounded-full bg-slate-900 py-3 text-sm font-medium text-white transition-colors hover:bg-sky-600"
      >
        Book Appointment
      </button>
    </motion.li>
  );
};
