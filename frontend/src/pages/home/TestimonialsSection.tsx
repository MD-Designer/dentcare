import { Quote, Star } from "lucide-react";
import { Reveal } from "@/shared/components/ui/Reveal";
import { SectionHeading } from "./SectionHeading";
import { testimonials } from "./homeData";

export const TestimonialsSection = () => (
  <section className="mx-auto max-w-6xl px-6 py-20">
    <SectionHeading
      align="center"
      eyebrow="Testimonials"
      title="What our patients say"
    />

    <ul className="mt-14 grid gap-6 md:grid-cols-3">
      {testimonials.map((item, index) => (
        <Reveal key={item.name} delay={index * 0.1}>
          <li className="relative h-full rounded-3xl border border-emerald-100 bg-white p-7 shadow-lg shadow-emerald-900/5">
            <Quote className="absolute right-6 top-6 text-emerald-100" size={40} />

            <div
              className="flex gap-0.5"
              role="img"
              aria-label={`${item.rating} out of 5 stars`}
            >
              {Array.from({ length: item.rating }).map((_, i) => (
                <Star key={i} size={16} className="fill-amber-400 text-amber-400" />
              ))}
            </div>

            <p className="mt-4 leading-7 text-slate-600">{item.text}</p>

            <div className="mt-6 flex items-center gap-3">
              <span className="flex size-11 items-center justify-center rounded-full bg-[#073B32] font-bold text-[#A7E8C0]">
                {item.name[0]}
              </span>
              <div>
                <p className="font-semibold text-slate-900">{item.name}</p>
                <p className="text-sm text-slate-500">{item.role}</p>
              </div>
            </div>
          </li>
        </Reveal>
      ))}
    </ul>
  </section>
);