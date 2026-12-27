import { Reveal } from "@/shared/components/ui/Reveal";
import { SectionHeading } from "./SectionHeading";
import { steps } from "./homeData";

export const HowItWorksSection = () => (
  <section className="mx-auto max-w-6xl px-6 py-20">
    <SectionHeading
      align="center"
      eyebrow="How it works"
      title="Book in three simple steps"
      subtitle="No phone calls and no waiting on hold."
    />

    <ol className="relative mt-16 grid gap-10 md:grid-cols-3">
      <div className="absolute left-[16%] right-[16%] top-8 hidden border-t-2 border-dashed border-emerald-200 md:block" />

      {steps.map(({ icon: Icon, title, text }, index) => (
        <Reveal key={title} delay={index * 0.12}>
          <li className="relative text-center">
            <span className="relative mx-auto flex size-16 items-center justify-center rounded-full bg-[#073B32] text-[#A7E8C0] shadow-lg shadow-emerald-900/20">
              <Icon size={26} />
              <span className="absolute -right-1 -top-1 flex size-6 items-center justify-center rounded-full bg-[#A7E8C0] text-xs font-bold text-[#073B32]">
                {index + 1}
              </span>
            </span>
            <h3 className="mt-6 text-lg font-bold text-slate-900">{title}</h3>
            <p className="mx-auto mt-2 max-w-xs text-slate-500">{text}</p>
          </li>
        </Reveal>
      ))}
    </ol>
  </section>
);