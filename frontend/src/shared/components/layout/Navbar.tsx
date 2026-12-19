import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Menu, X, Plus } from "lucide-react";
import type { NavLink } from "@/types";

const navLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Our Doctors", href: "#doctors" },
  { label: "Treatments", href: "#services" },
  { label: "About Us", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="relative z-50 w-full overflow-visible bg-gradient-to-br from-[#073B32] via-[#0B5145] to-[#073B40]">
      {/* Background decoration */}

      <div className="relative mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-10">
        {/* Logo */}
        <a href="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-full border border-emerald-200/30 bg-emerald-300/10">
            <Plus className="text-[#A7E8C0]" size={27} strokeWidth={2.5} />
          </div>

          <div>
            <h1 className="text-xl font-extrabold tracking-tight text-white">
              Dental<span className="text-[#A7E8C0]">Care</span>
            </h1>
            <p className="text-[9px] font-medium uppercase tracking-[0.3em] text-emerald-100/60">
              Modern Dental Studio
            </p>
          </div>
        </a>

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-9 lg:flex">
          {navLinks.map((link, index) => (
            <motion.a
              key={link.label}
              href={link.href}
              whileHover={{ y: -1 }}
              className={`relative py-2 text-[13px] font-medium transition-colors ${
                index === 0
                  ? "text-[#A7E8C0]"
                  : "text-emerald-50/70 hover:text-white"
              }`}
            >
              {link.label}

              {index === 0 && (
                <span className="absolute -bottom-1 left-0 h-[2px] w-full rounded-full bg-[#A7E8C0]" />
              )}
            </motion.a>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden lg:block">
          <motion.a
            href="/booking"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="group flex items-center gap-4 rounded-full bg-[#A7E8C0] py-2 pl-6 pr-2 text-sm font-bold text-[#073B32] transition-colors hover:bg-[#C6F5D6]"
          >
            Book Appointment
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#073B32] text-white transition-transform group-hover:rotate-45">
              <ArrowUpRight size={19} />
            </span>
          </motion.a>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          className="rounded-full border border-white/20 p-3 text-white lg:hidden"
        >
          {isOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Dark overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 top-[100px] z-40 bg-black/50 backdrop-blur-[2px] lg:hidden"
            />

            {/* Dropdown menu */}
            <motion.div
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="absolute left-0 top-full z-50 w-full border-t border-white/10 bg-[#073B32]/95 shadow-2xl backdrop-blur-xl lg:hidden"
            >
              <nav className="flex flex-col gap-1 px-6 py-5">
                {navLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="rounded-xl px-4 py-3 text-sm font-medium text-emerald-50 transition hover:bg-white/10 hover:text-[#A7E8C0]"
                  >
                    {link.label}
                  </a>
                ))}

                <a
                  href="/booking"
                  onClick={() => setIsOpen(false)}
                  className="mt-3 flex items-center justify-between rounded-full bg-[#A7E8C0] px-5 py-3 font-bold text-[#073B32]"
                >
                  Book Appointment
                  <ArrowUpRight size={20} />
                </a>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Bottom accent */}
      <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-emerald-200/40 to-transparent" />
    </header>
  );
};

export default Navbar;
