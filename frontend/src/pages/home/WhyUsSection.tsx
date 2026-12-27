import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowUpRight, Check } from "lucide-react";
import { ImageWithFallback } from "@/shared/components/ui/ImageWithFallback";
import { Reveal } from "@/shared/components/ui/Reveal";
import { SectionHeading } from "./SectionHeading";
import { whyUs } from "./homeData";

export const WhyUsSection = () => (
  <section className="bg-emerald-50/60 py-20">
    <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 lg:grid-cols-2">
      <Reveal className="relative">
        <ImageWithFallback
          src={`${import.meta.env.BASE_URL}images/clinic.webp`}
          alt="Our modern dental clinic"
          className="h-[420px] w-full rounded-[2rem] shadow-2xl shadow-emerald-900/15"
        />
        <ImageWithFallback
          src={`${import.meta.env.BASE_URL}images/care.png`}
          alt="A dentist caring for a patient"
          className="absolute -bottom-8 -right-4 hidden h-48 w-48 rounded-3xl border-8 border-emerald-50 shadow-xl sm:block"
        />
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -left-3 top-8 rounded-2xl bg-white px-5 py-3 shadow-xl"
        >
          <p className="text-2xl font-extrabold text-emerald-700">15+</p>
          <p className="text-xs text-slate-500">Years of care</p>
        </motion.div>
      </Reveal>

      <div>
        <SectionHeading
          eyebrow="Why DentalCare"
          title="Care that feels easy and comfortable"
          subtitle="We designed every step around you, from booking to your last check."
        />

        <ul className="mt-10 space-y-5">
          {whyUs.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.08}>
              <li className="flex gap-4">
                <span className="mt-1 flex size-7 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-white">
                  <Check size={16} strokeWidth={3} />
                </span>
                <div>
                  <p className="font-semibold text-slate-900">{item.title}</p>
                  <p className="text-slate-500">{item.text}</p>
                </div>
              </li>
            </Reveal>
          ))}
        </ul>

        <Link
          to="/booking"
          className="group mt-10 inline-flex items-center gap-4 rounded-full bg-[#073B32] py-2 pl-6 pr-2 text-sm font-bold text-[#A7E8C0] transition-colors hover:bg-[#0B5145]"
        >
          Book Appointment
          <span className="flex size-9 items-center justify-center rounded-full bg-[#A7E8C0] text-[#073B32] transition-transform group-hover:rotate-45">
            <ArrowUpRight size={19} />
          </span>
        </Link>
      </div>
    </div>
  </section>
);