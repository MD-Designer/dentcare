import { useNavigate } from "react-router-dom";
import { DoctorList } from "@/features/doctors";

const DoctorsPage = () => {
  const navigate = useNavigate();

  return (
    <div className="mx-auto max-w-5xl px-6 py-10">
      <h1 className="mb-6 text-2xl font-bold">Our Doctors</h1>
      <DoctorList onBook={(id) => navigate(`/booking?doctorId=${id}`)} />
    </div>
  );
};

export default DoctorsPage;