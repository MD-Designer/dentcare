import { MotionConfig, motion, type Variants } from "motion/react";
import { Check, Plus, Sparkles } from "lucide-react";
import { services } from "../data/services";
import { useCartStore } from "../store/cartStore";

const list: Variants = {
  show: { transition: { staggerChildren: 0.12 } },
};

const card: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0 },
};

export const ServiceList = () => {
  const items = useCartStore((state) => state.items);
  const addItem = useCartStore((state) => state.addItem);

  return (
    <MotionConfig reducedMotion="user">
      <motion.ul
        variants={list}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 gap-6 py-6 md:grid-cols-3"
      >
        {services.map((service) => {
          const added = items.some((item) => item.id === service.id);

          return (
            <motion.li
              key={service.id}
              variants={card}
              whileHover={{ y: -8 }}
              className="flex flex-col rounded-3xl border border-slate-200/70 bg-white p-6 shadow-lg shadow-slate-900/5 transition-shadow hover:shadow-2xl hover:shadow-sky-900/10"
            >
              <span className="flex size-12 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500 to-teal-400 text-white">
                <Sparkles size={22} />
              </span>

              <h2 className="mt-5 text-lg font-semibold text-slate-900">
                {service.name}
              </h2>
              <p className="mt-1 mb-6 text-2xl font-bold text-slate-900">
                {service.price.toLocaleString()}
              </p>

              <motion.button
                type="button"
                whileTap={{ scale: 0.95 }}
                disabled={added}
                onClick={() => addItem(service)}
                className={`mt-auto flex items-center justify-center gap-2 rounded-full py-3 text-sm font-medium transition-colors ${
                  added
                    ? "bg-teal-50 text-teal-700"
                    : "bg-slate-900 text-white hover:bg-sky-600"
                }`}
              >
                {added ? <Check size={18} /> : <Plus size={18} />}
                {added ? "Booked" : "Book"}
              </motion.button>
            </motion.li>
          );
        })}
      </motion.ul>
    </MotionConfig>
  );
};