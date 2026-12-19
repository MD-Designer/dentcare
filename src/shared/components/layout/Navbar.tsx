import { useState } from "react";
import { motion } from "motion/react";
import { ShoppingBag } from "lucide-react";
import { Modal } from "@/shared/components/ui/Modal";
import { Cart } from "@/features/appointments/components/Cart";
import { useCartStore } from "@/features/appointments/store/cartStore";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const count = useCartStore((state) => state.items.length);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-slate-200/60 bg-white/70 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <span className="bg-gradient-to-r from-sky-600 to-teal-500 bg-clip-text text-2xl font-bold tracking-tight text-transparent">
            DentCare
          </span>

          <motion.button
            type="button"
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsOpen(true)}
            aria-label={`Open cart, ${count} items`}
            className="relative flex items-center gap-2 rounded-full bg-slate-700 transition hover:bg-slate-800 px-5 py-2.5 text-sm font-medium text-white shadow-lg shadow-slate-900/20"
          >
            <ShoppingBag size={18} />
            Cart
            {count > 0 && (
              <motion.span
                key={count}
                initial={{ scale: 0.4 }}
                animate={{ scale: 1 }}
                className="absolute -top-1.5 -right-1.5 flex size-5 items-center justify-center rounded-full bg-teal-400 text-xs font-bold text-slate-900"
              >
                {count}
              </motion.span>
            )}
          </motion.button>
        </div>
      </header>

      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)}>
        <Cart />
      </Modal>
    </>
  );
};

export default Navbar;