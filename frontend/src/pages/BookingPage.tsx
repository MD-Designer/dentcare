import { motion } from "motion/react";
import { useSearchParams } from "react-router-dom";
import { BadgeCheck, CalendarDays, Star, Stethoscope } from "lucide-react";
import { BookingForm } from "@/features/appointments";
import { doctors } from "@/features/doctors";

const steps = [
  { icon: Stethoscope, title: "Choose your doctor", text: "Pick the specialist you need." },
  { icon: CalendarDays, title: "Pick a date and time", text: "Only free times are shown." },
  { icon: BadgeCheck, title: "Confirm", text: "Your booking is saved instantly." },
];

const BookingPage = () => {
  const [searchParams] = useSearchParams();
  const doctorIdParam = searchParams.get("doctorId");

  const selectedDoctor = doctors.find((doctor) => doctor.id === doctorIdParam);

  return (
    <main className="relative isolate overflow-hidden min-h-screen">
      <div className="absolute -top-24 -left-24 -z-10 size-96 rounded-full bg-sky-200/50 blur-3xl" />
      <div className="absolute top-60 -right-24 -z-10 size-96 rounded-full bg-teal-200/40 blur-3xl" />

      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-14 md:grid-cols-5">
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="md:col-span-2"
        >
          <p className="inline-block rounded-full bg-white px-4 py-1.5 text-sm text-sky-700 shadow-sm">
            Online booking
          </p>
          <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight text-slate-900">
            Book your{" "}
            <span className="bg-gradient-to-r from-sky-600 to-teal-500 bg-clip-text text-transparent">
              dental visit
            </span>
          </h1>
          <p className="mt-4 text-slate-600">
            It takes less than a minute. No phone calls needed.
          </p>

          {selectedDoctor && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mt-8 flex items-center gap-4 rounded-2xl border border-white bg-white/80 p-4 shadow-lg shadow-sky-900/5 backdrop-blur"
            >
              <span className="flex size-12 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500 to-teal-400 text-white">
                <Stethoscope size={22} />
              </span>
              <div className="flex-1">
                <p className="font-semibold text-slate-900">{selectedDoctor.name}</p>
                <p className="text-sm text-slate-500">{selectedDoctor.specialty}</p>
              </div>
              <span className="flex items-center gap-1 text-sm font-medium">
                <Star size={16} className="fill-amber-400 text-amber-400" />
                {selectedDoctor.rating}
              </span>
            </motion.div>
          )}

          <ol className="mt-10 space-y-5">
            {steps.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex gap-4">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-sky-100 text-sky-600">
                  <Icon size={20} />
                </span>
                <div>
                  <p className="font-medium text-slate-900">{title}</p>
                  <p className="text-sm text-slate-500">{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="md:col-span-3"
        >
          <div className="rounded-3xl border border-white bg-white/80 p-6 shadow-2xl shadow-sky-900/10 backdrop-blur-xl md:p-8">
            <h2 className="mb-6 text-xl font-bold text-slate-900">
              Appointment details
            </h2>
            <BookingForm defaultDoctorId={selectedDoctor?.id} />
          </div>
        </motion.section>
      </div>
    </main>
  );
};

export default BookingPage;