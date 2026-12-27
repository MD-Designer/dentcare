import { doctors } from "../data/doctors";
import { DoctorCard } from "./DoctorCard";

interface DoctorListProps {
  onBook: (doctorId: string) => void;
  limit?: number;
}

export const DoctorList = ({ onBook, limit }: DoctorListProps) => {
  const visibleDoctors = limit ? doctors.slice(0, limit) : doctors;
  return (
    <ul className="grid grid-cols-1 gap-6 md:grid-cols-3">
      {visibleDoctors.map((doctor) => (
        <DoctorCard key={doctor.id} doctor={doctor} onBook={onBook} />
      ))}
    </ul>
  );
};
