import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/shared/components/ui/Reveal";

export const CtaSection = () => (
  <section className="mx-auto max-w-6xl px-6 py-20">
    <Reveal>
      <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#073B32] via-[#0B5145] to-[#073B40] px-8 py-16 text-center shadow-2xl shadow-emerald-900/20 md:px-16">
        <div className="absolute -left-16 -top-16 size-64 rounded-full bg-emerald-300/10 blur-2xl" />
        <div className="absolute -bottom-20 -right-10 size-72 rounded-full bg-emerald-300/10 blur-2xl" />

        <h2 className="relative text-3xl font-extrabold text-white md:text-5xl">
          Ready for a healthier smile?
        </h2>
        <p className="relative mx-auto mt-4 max-w-xl text-emerald-50/70">
          Choose your doctor and a free time. It takes less than a minute.
        </p>

        <div className="relative mt-8 flex flex-wrap justify-center gap-3">
          <Link
            to="/booking"
            className="group inline-flex items-center gap-4 rounded-full bg-[#A7E8C0] py-2 pl-6 pr-2 text-sm font-bold text-[#073B32] transition-colors hover:bg-[#C6F5D6]"
          >
            Book Appointment
            <span className="flex size-9 items-center justify-center rounded-full bg-[#073B32] text-white transition-transform group-hover:rotate-45">
              <ArrowUpRight size={19} />
            </span>
          </Link>
          <Link
            to="/doctors"
            className="rounded-full border border-white/25 px-7 py-3 text-sm font-medium text-white transition-colors hover:border-[#A7E8C0] hover:text-[#A7E8C0]"
          >
            Meet our doctors
          </Link>
        </div>
      </div>
    </Reveal>
  </section>
);