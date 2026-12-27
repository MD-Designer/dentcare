import { Link, useNavigate } from "react-router-dom";
import { DoctorList } from "@/features/doctors";
import { Reveal } from "@/shared/components/ui/Reveal";
import { SectionHeading } from "./SectionHeading";

export const DoctorsSection = () => {
  const navigate = useNavigate();

  return (
    <section className="bg-emerald-50/60 py-20">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Our doctors"
          title="Specialists you can trust"
          subtitle="Experienced doctors, each focused on what they do best."
        />

        <Reveal className="mt-12">
          <DoctorList
            limit={3}
            onBook={(id) => navigate(`/booking?doctorId=${id}`)}
          />
        </Reveal>

        <div className="mt-10 text-center">
          <Link
            to="/doctors"
            className="inline-block rounded-full border border-emerald-600 px-8 py-3 font-medium text-emerald-700 transition hover:bg-emerald-50"
          >
            View all doctors
          </Link>
        </div>
      </div>
    </section>
  );
};