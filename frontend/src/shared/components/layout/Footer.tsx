import { Link } from "react-router-dom";
import { Clock, Mail, MapPin, Phone, Plus } from "lucide-react";

const quickLinks = [
  { label: "Home", to: "/" },
  { label: "Our Doctors", to: "/doctors" },
  { label: "Book Appointment", to: "/booking" },
  { label: "My Appointments", to: "/appointments" },
];

const linkClass = "text-emerald-50/60 transition-colors hover:text-[#A7E8C0]";

export const Footer = () => (
  <footer className="bg-gradient-to-br from-[#073B32] via-[#0B5145] to-[#073B40]">
    <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 sm:grid-cols-2 lg:grid-cols-4 xl:px-10">
      <div>
        <Link to="/" className="flex items-center gap-3">
          <span className="flex size-11 items-center justify-center rounded-full border border-emerald-200/30 bg-emerald-300/10">
            <Plus className="text-[#A7E8C0]" size={26} strokeWidth={2.5} />
          </span>
          <span className="text-xl font-extrabold text-white">
            Dental<span className="text-[#A7E8C0]">Care</span>
          </span>
        </Link>
        <p className="mt-4 max-w-xs text-sm leading-7 text-emerald-50/60">
          Modern, gentle dental care with simple online booking.
        </p>
      </div>

      <nav aria-label="Quick links">
        <h3 className="font-semibold text-white">Quick links</h3>
        <ul className="mt-4 space-y-3 text-sm">
          {quickLinks.map((link) => (
            <li key={link.to}>
              <Link to={link.to} className={linkClass}>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div>
        <h3 className="font-semibold text-white">Opening hours</h3>
        <ul className="mt-4 space-y-3 text-sm text-emerald-50/60">
          <li className="flex items-center gap-3">
            <Clock size={16} className="text-[#A7E8C0]" />
            Sat – Thu: 09:00 – 17:00
          </li>
          <li className="pl-7">Friday: Closed</li>
        </ul>
      </div>

      <div>
        <h3 className="font-semibold text-white">Contact</h3>
        <ul className="mt-4 space-y-3 text-sm text-emerald-50/60">
          <li className="flex items-center gap-3">
            <MapPin size={16} className="shrink-0 text-[#A7E8C0]" />
            123 Example Street, Arak
          </li>
          <li className="flex items-center gap-3">
            <Phone size={16} className="shrink-0 text-[#A7E8C0]" />
            <a href="tel:+980000000000" className={linkClass}>
              +98 000 000 0000
            </a>
          </li>
          <li className="flex items-center gap-3">
            <Mail size={16} className="shrink-0 text-[#A7E8C0]" />
            <a href="mailto:hello@dentalcare.example" className={linkClass}>
              hello@dentalcare.example
            </a>
          </li>
        </ul>
      </div>
    </div>

    <div className="border-t border-white/10 py-5 text-center text-xs text-emerald-50/40">
      © {new Date().getFullYear()} DentalCare. All rights reserved.
    </div>
  </footer>
);