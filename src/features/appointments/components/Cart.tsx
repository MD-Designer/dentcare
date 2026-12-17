import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { ShoppingBag, Trash2 } from "lucide-react";
import { useCartStore } from "../store/cartStore";

export const Cart = () => {
  const items = useCartStore((state) => state.items);
  const removeItem = useCartStore((state) => state.removeItem);

  const total = items.reduce((sum, item) => sum + item.price, 0);

  return (
    <MotionConfig reducedMotion="user">
      <h2 className="text-xl font-bold text-slate-900">Your Cart</h2>

      {items.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex flex-col items-center gap-3 py-12 text-slate-400"
        >
          <ShoppingBag size={40} />
          <p>Your cart is empty</p>
        </motion.div>
      ) : (
        <ul className="mt-5 max-h-72 space-y-3 overflow-y-auto">
          <AnimatePresence initial={false}>
            {items.map((item) => (
              <motion.li
                key={item.id}
                layout
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 60 }}
                className="flex items-center justify-between rounded-2xl bg-slate-50 p-4"
              >
                <div>
                  <p className="font-medium text-slate-900">{item.name}</p>
                  <p className="text-sm text-slate-500">
                    {item.price.toLocaleString()}
                  </p>
                </div>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.85 }}
                  onClick={() => removeItem(item.id)}
                  aria-label={`Remove ${item.name}`}
                  className="rounded-full p-2 text-slate-400 transition-colors hover:bg-red-50 hover:text-red-500"
                >
                  <Trash2 size={18} />
                </motion.button>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      )}

      <div className="mt-6 flex items-center justify-between border-t border-slate-200 pt-4">
        <span className="text-slate-500">Total</span>
        <motion.span
          key={total}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-2xl font-bold text-slate-900"
        >
          {total.toLocaleString()}
        </motion.span>
      </div>
    </MotionConfig>
  );
};