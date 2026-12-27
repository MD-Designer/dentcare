import { AnimatePresence } from "framer-motion";
import { doctors } from "../data/doctors";
import type { Doctor } from "../types";
import { DoctorCard } from "./DoctorCard";

interface DoctorListProps {
  onBook: (doctorId: string) => void;
  limit?: number;
  items?: Doctor[];
}

export const DoctorList = ({ onBook, limit, items }: DoctorListProps) => {
  const source = items ?? doctors;
  const visible = limit ? source.slice(0, limit) : source;

  return (
    <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      <AnimatePresence initial={false}>
        {visible.map((doctor) => (
          <DoctorCard key={doctor.id} doctor={doctor} onBook={onBook} />
        ))}
      </AnimatePresence>
    </ul>
  );
};