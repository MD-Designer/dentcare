import { motion } from "framer-motion";
import { Reveal } from "@/shared/components/ui/Reveal";
import { SectionHeading } from "./SectionHeading";
import { treatments } from "./homeData";

export const TreatmentsSection = () => (
  <section className="mx-auto max-w-6xl px-6 py-20">
    <SectionHeading
      eyebrow="Our treatments"
      title="Complete care for every smile"
      subtitle="From a simple checkup to advanced treatments, everything is under one roof."
    />

    <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {treatments.map(({ icon: Icon, title, text }, index) => (
        <Reveal key={title} delay={index * 0.08}>
          <motion.li
            whileHover={{ y: -8 }}
            transition={{ type: "spring", stiffness: 300, damping: 22 }}
            className="group h-full rounded-3xl border border-emerald-100 bg-white p-7 shadow-lg shadow-emerald-900/5 transition-shadow hover:shadow-2xl hover:shadow-emerald-900/10"
          >
            <span className="flex size-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 transition-colors group-hover:bg-[#073B32] group-hover:text-[#A7E8C0]">
              <Icon size={26} />
            </span>
            <h3 className="mt-5 text-lg font-bold text-slate-900">{title}</h3>
            <p className="mt-2 leading-7 text-slate-500">{text}</p>
          </motion.li>
        </Reveal>
      ))}
    </ul>
  </section>
);