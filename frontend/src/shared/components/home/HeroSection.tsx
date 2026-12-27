import { MotionConfig, motion, type Variants } from "motion/react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { HeroCard3D } from "./HeroCard3D";


const container: Variants = {
  show: { transition: { staggerChildren: 0.12 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export const HeroSection = () => {
  const navigate = useNavigate();

  return (
    <MotionConfig reducedMotion="user">
      <section className="relative isolate overflow-hidden">
        <div className="absolute -top-32 -left-32 -z-10 size-96 rounded-full bg-sky-200/60 blur-3xl" />
        <div className="absolute top-40 -right-32 -z-10 size-96 rounded-full bg-teal-200/50 blur-3xl" />

        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 md:grid-cols-2 md:py-24">
          <motion.div variants={container} initial="hidden" animate="show">
            <motion.p
              variants={item}
              className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-sm text-sky-700 shadow-sm"
            >
              <ShieldCheck size={16} /> Gentle, modern dental care
            </motion.p>

            <motion.h1
              variants={item}
              className="mt-6 text-5xl font-bold leading-[1.1] tracking-tight text-slate-900 md:text-6xl"
            >
              A healthier smile,{" "}
              <span className="bg-gradient-to-r from-sky-600 to-teal-500 bg-clip-text text-transparent">
                booked in seconds
              </span>
            </motion.h1>

            <motion.p variants={item} className="mt-6 max-w-md text-lg text-slate-600">
              Choose your dentist, pick a free time and you're done. No phone calls.
            </motion.p>

            <motion.div variants={item} className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => navigate("/booking")}
                className="flex items-center gap-2 rounded-full bg-slate-900 px-8 py-3 font-medium text-white shadow-lg shadow-slate-900/20 transition hover:-translate-y-0.5 hover:bg-sky-600"
              >
                Book Appointment <ArrowRight size={18} />
              </button>
              <button
                type="button"
                onClick={() => navigate("/doctors")}
                className="rounded-full border border-slate-300 bg-white px-8 py-3 font-medium text-slate-700 transition hover:border-sky-500 hover:text-sky-600"
              >
                Meet our doctors
              </button>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            <HeroCard3D />
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  );
};