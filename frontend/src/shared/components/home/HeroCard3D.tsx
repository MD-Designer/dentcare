import type { PointerEvent } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import { useNavigate } from "react-router-dom";
import { CalendarCheck, ShieldCheck, Star } from "lucide-react";
import { doctors } from "@/features/doctors";

const slots = ["09:00", "10:30", "14:00"];
const loop = { duration: 4, repeat: Infinity, ease: "easeInOut" } as const;

export const HeroCard3D = () => {
  const navigate = useNavigate();
  const reduce = useReducedMotion();
  const doctor = doctors[0];

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const spring = { stiffness: 150, damping: 18 };
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-18, 18]), spring);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [14, -14]), spring);

  const handleMove = (e: PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  const float = (offset: number) => (reduce ? {} : { y: [0, offset, 0] });

  return (
    <div
      className="mx-auto w-full max-w-sm py-10"
      style={{ perspective: 1000 }}
      onPointerMove={handleMove}
      onPointerLeave={reset}
    >
      <motion.div
        className="relative rounded-3xl bg-white p-6 shadow-2xl shadow-sky-900/20"
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      >
        <motion.div style={{ z: 50 }} className="flex items-center justify-between">
          <div>
            <p className="font-semibold text-slate-900">{doctor.name}</p>
            <p className="text-sm text-slate-500">{doctor.specialty}</p>
          </div>
          <span className="flex items-center gap-1 text-sm font-medium">
            <Star size={16} className="fill-amber-400 text-amber-400" />
            {doctor.rating}
          </span>
        </motion.div>

        <motion.div style={{ z: 30 }} className="mt-6 grid grid-cols-3 gap-2">
          {slots.map((slot) => (
            <motion.button
              key={slot}
              type="button"
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate(`/booking?doctorId=${doctor.id}`)}
              className="rounded-xl border border-slate-200 py-2 text-sm hover:border-sky-500 hover:bg-sky-50"
            >
              {slot}
            </motion.button>
          ))}
        </motion.div>

        <motion.div
          style={{ z: 90 }}
          animate={float(-10)}
          transition={loop}
          className="absolute -top-6 -right-4 flex items-center gap-2 rounded-2xl bg-sky-600 px-4 py-2 text-sm text-white shadow-xl"
        >
          <CalendarCheck size={16} /> Available today
        </motion.div>

        <motion.div
          style={{ z: 80 }}
          animate={float(10)}
          transition={loop}
          className="absolute -bottom-6 -left-4 flex items-center gap-2 rounded-2xl bg-white px-4 py-2 text-sm text-slate-700 shadow-xl"
        >
          <ShieldCheck size={16} className="text-teal-500" /> Verified dentist
        </motion.div>
      </motion.div>
    </div>
  );
};