import { Reveal } from "@/shared/components/ui/Reveal";
import { CountUp } from "./CountUp";
import { stats } from "./homeData";

export const StatsSection = () => (
  <section className="bg-gradient-to-br from-[#073B32] via-[#0B5145] to-[#073B40]">
    <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-6 py-14 md:grid-cols-4">
      {stats.map((stat, index) => (
        <Reveal key={stat.label} delay={index * 0.1} className="text-center">
          <p className="text-4xl font-extrabold text-[#A7E8C0] md:text-5xl">
            <CountUp to={stat.value} suffix={stat.suffix} />
          </p>
          <p className="mt-2 text-sm text-emerald-50/70">{stat.label}</p>
        </Reveal>
      ))}
    </div>
  </section>
);