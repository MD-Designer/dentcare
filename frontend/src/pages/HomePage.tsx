import { motion } from "framer-motion";
import { DoctorList } from "@/features/doctors";
import Hero from "@/shared/components/home/Hero";
import type { ReactNode } from "react";
import { useNavigate } from "react-router-dom";

interface SectionProps {
  title: string;
  subtitle: string;
  children: ReactNode;
}

const ToothIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.4"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-12 w-12"
  >
    <path d="M12 3.5c-2.5-1.8-7-1.2-8 2.5-1.1 4.1 1.6 7.3 2.5 10.5.5 1.8 1 4 2.5 4 2 0 1.6-6.5 3-6.5s1 6.5 3 6.5c1.5 0 2-2.2 2.5-4 1-3.2 3.6-6.4 2.5-10.5-1-3.7-5.5-4.3-8-2.5Z" />
  </svg>
);

const Section = ({ title, subtitle, children }: SectionProps) => (
  <section className="relative isolate mx-auto max-w-6xl overflow-hidden px-6 py-20">
    {/* Background Pattern */}
    <div
      className="pointer-events-none absolute inset-0 -z-10 opacity-[0.08]"
      style={{
        backgroundImage: `
          radial-gradient(#059669 1px, transparent 1px)
        `,
        backgroundSize: "24px 24px",
      }}
    />

    {/* Decorative Glow */}
    <div className="pointer-events-none absolute -right-20 top-0 -z-10 h-72 w-72 rounded-full " />

    <div className="relative">
      {/* Floating Dental Icon */}
      <motion.div
        initial={{ opacity: 0, scale: 0.7, rotate: -15 }}
        whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="mb-7 flex h-20 w-20 items-center justify-center rounded-3xl border border-emerald-100 bg-white text-emerald-600 shadow-xl shadow-emerald-900/5"
      >
        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        >
          <ToothIcon />
        </motion.div>
      </motion.div>

      {/* Title */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <span className="text-xs font-bold tracking-[0.3em] text-emerald-600">
          PREMIUM DENTAL EXPERIENCE
        </span>

        <h2 className="mt-5 max-w-3xl text-4xl font-extrabold leading-tight tracking-tight text-slate-900 md:text-6xl">
          {title}
        </h2>

        <p className="mt-6 max-w-2xl text-base leading-8 text-slate-500 md:text-lg">
          {subtitle}
        </p>
      </motion.div>

      {/* Animated Accent */}
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: 100 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.2 }}
        className="mt-8 h-1 rounded-full bg-emerald-500"
      />
    </div>

    {/* Content */}
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, delay: 0.2 }}
      className="relative mt-12"
    >
      {children}
    </motion.div>
  </section>
);

const HomePage = () => {
  const navigate = useNavigate();
  return (
    <div>
      <Hero />

      <Section
        title="Our Doctors"
        subtitle="Experienced specialists you can trust."
      >
        <DoctorList
          limit={3}
          onBook={(id) => navigate(`/booking?doctorId=${id}`)}
        />

        <div className="mt-10 text-center">
          <button
            type="button"
            onClick={() => navigate("/doctors")}
            className="rounded-full border border-emerald-600 px-8 py-3 font-medium text-emerald-700 transition hover:bg-emerald-50"
          >
            View all doctors
          </button>
        </div>
      </Section>
    </div>
  );
};

export default HomePage;
