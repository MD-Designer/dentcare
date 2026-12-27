import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Menu, X, Plus } from "lucide-react";
import type { NavLink as NavItem } from "@/types";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { useAuthStore } from "@/features/auth";
import { UserMenu } from "./UserMenu";

const navLinks: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Our Doctors", href: "/doctors" },
  { label: "Treatments", href: "/services" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const authButtonClass =
  "rounded-full border border-white/25 px-4 py-1.5 text-sm font-medium text-emerald-50/80 transition-colors";

const mobileLinkClass = ({ isActive }: { isActive: boolean }) =>
  `rounded-xl px-4 py-3 text-sm font-medium transition hover:bg-white/10 hover:text-[#A7E8C0] ${
    isActive ? "bg-white/10 text-[#A7E8C0]" : "text-emerald-50"
  }`;

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const navigate = useNavigate();

  const closeMenu = () => setIsOpen(false);

  const handleLogout = () => {
    logout();
    closeMenu();
    navigate("/");
    toast.success("You have been logged out");
  };

  return (
    <header className="relative z-50 w-full overflow-visible bg-gradient-to-br from-[#073B32] via-[#0B5145] to-[#073B40]">
      <div className="relative mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-6 xl:px-10">
        {/* Logo */}
        <Link to="/" className="flex shrink-0 items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-full border border-emerald-200/30 bg-emerald-300/10">
            <Plus className="text-[#A7E8C0]" size={27} strokeWidth={2.5} />
          </div>

          <div>
            <span className="block text-xl font-extrabold tracking-tight text-white">
              Dental<span className="text-[#A7E8C0]">Care</span>
            </span>
            <span className="block text-[9px] font-medium uppercase tracking-[0.3em] text-emerald-100/60">
              Modern Dental Studio
            </span>
          </div>
        </Link>

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-8 xl:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.label}
              to={link.href}
              end={link.href === "/"}
              className={({ isActive }) =>
                `relative whitespace-nowrap py-2 text-[13px] font-medium transition-all hover:-translate-y-px ${
                  isActive
                    ? "text-[#A7E8C0]"
                    : "text-emerald-50/70 hover:text-white"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {link.label}
                  {isActive && (
                    <span className="absolute -bottom-1 left-0 h-[2px] w-full rounded-full bg-[#A7E8C0]" />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Desktop actions */}
        <div className="hidden shrink-0 items-center gap-4 xl:flex">
          {user ? (
            <UserMenu />
          ) : (
            <Link
              to="/login"
              className={`${authButtonClass} hover:border-[#A7E8C0] hover:text-[#A7E8C0]`}
            >
              Log in
            </Link>
          )}

          <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
            <Link
              to="/booking"
              className="group flex items-center gap-4 whitespace-nowrap rounded-full bg-[#A7E8C0] py-2 pl-6 pr-2 text-sm font-bold text-[#073B32] transition-colors hover:bg-[#C6F5D6]"
            >
              Book Appointment
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#073B32] text-white transition-transform group-hover:rotate-45">
                <ArrowUpRight size={19} />
              </span>
            </Link>
          </motion.div>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          className="rounded-full border border-white/20 p-3 text-white xl:hidden"
        >
          {isOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeMenu}
              className="fixed inset-0 top-[100px] z-40 bg-black/50 backdrop-blur-[2px] xl:hidden"
            />

            <motion.div
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="absolute left-0 top-full z-50 max-h-[calc(100vh-100px)] w-full overflow-y-auto border-t border-white/10 bg-[#073B32]/95 shadow-2xl backdrop-blur-xl xl:hidden"
            >
              <nav className="flex flex-col gap-1 px-6 py-5">
                {navLinks.map((link) => (
                  <NavLink
                    key={link.label}
                    to={link.href}
                    end={link.href === "/"}
                    onClick={closeMenu}
                    className={mobileLinkClass}
                  >
                    {link.label}
                  </NavLink>
                ))}

                {user && (
                  <NavLink
                    to="/appointments"
                    onClick={closeMenu}
                    className={mobileLinkClass}
                  >
                    My Appointments
                  </NavLink>
                )}

                <div className="mt-2 flex items-center justify-between gap-3 border-t border-white/10 px-4 pt-4">
                  {user ? (
                    <>
                      <span className="truncate text-sm text-emerald-50/70">
                        Hi, {user.name}
                      </span>
                      <button
                        type="button"
                        onClick={handleLogout}
                        className={`${authButtonClass} shrink-0 hover:border-red-300 hover:text-red-300`}
                      >
                        Log out
                      </button>
                    </>
                  ) : (
                    <Link
                      to="/login"
                      onClick={closeMenu}
                      className={`${authButtonClass} hover:border-[#A7E8C0] hover:text-[#A7E8C0]`}
                    >
                      Log in
                    </Link>
                  )}
                </div>

                <Link
                  to="/booking"
                  onClick={closeMenu}
                  className="mt-3 flex items-center justify-between rounded-full bg-[#A7E8C0] px-5 py-3 font-bold text-[#073B32]"
                >
                  Book Appointment
                  <ArrowUpRight size={20} />
                </Link>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-emerald-200/40 to-transparent" />
    </header>
  );
};

export default Navbar;