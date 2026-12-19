import { motion, type Variants } from "framer-motion";
import {
  ArrowUpRight,
  Play,
  ShieldCheck,
  Heart,
  Sparkles,
  Star,
} from "lucide-react";

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 25,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

// const floatingAnimation = {
//   y: [0, -18, 0],
//   transition: {
//     duration: 5,
//     repeat: Infinity,
//     ease: "easeInOut",
//   },
// };

const Hero = () => {
  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-br from-[#073B32] via-[#0B5145] to-[#073B40] text-white">
      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-emerald-400/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-teal-300/10 blur-[120px]" />

      {/* Hero Content */}
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 pb-20 pt-16 md:grid-cols-2 md:gap-8 md:px-10 lg:px-12 lg:pb-28 lg:pt-24">
        {/* Left Content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="relative z-20 max-w-xl"
        >
          <motion.div
            variants={itemVariants}
            className="mb-7 inline-flex items-center gap-2 rounded-full border border-emerald-200/20 bg-white/10 px-4 py-2 text-sm text-emerald-100 backdrop-blur-md"
          >
            <Sparkles size={16} className="text-[#A7E8C0]" />
            <span>Advanced Dental Care & Technology</span>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="text-4xl font-semibold leading-[1.15] tracking-tight sm:text-5xl lg:text-6xl"
          >
            Modern Dental Care
            <span className="mt-2 block text-[#A7E8C0]">
              For a Healthier You
            </span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="mt-7 max-w-lg text-base leading-8 text-emerald-50/75 sm:text-lg"
          >
            Experience personalized dental care with advanced technology, expert
            professionals, and a comfortable approach to your healthiest smile.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#appointment"
              className="group inline-flex items-center gap-3 rounded-full bg-[#A7E8C0] px-7 py-4 font-semibold text-[#073B32] shadow-lg shadow-emerald-950/20 transition-all duration-300 hover:-translate-y-1 hover:bg-white"
            >
              Book Appointment
              <ArrowUpRight
                size={19}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>

            <a
              href="#about"
              className="group inline-flex items-center gap-3 rounded-full border border-white/20 px-6 py-4 font-medium text-white transition-all duration-300 hover:border-[#A7E8C0]/60 hover:bg-white/10"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 transition-colors group-hover:bg-[#A7E8C0] group-hover:text-[#073B32]">
                <Play size={14} fill="currentColor" />
              </span>
              Discover More
            </a>
          </motion.div>

          {/* Small Text */}
          <motion.div
            variants={itemVariants}
            className="mt-9 flex items-center gap-3 text-sm text-emerald-100/70"
          >
            <ShieldCheck size={18} className="text-[#A7E8C0]" />
            <span>Professional care. Comfortable experience.</span>
          </motion.div>
        </motion.div>

        {/* Right Visual */}
        <div className="relative mx-auto flex min-h-[420px] w-full max-w-[580px] items-center justify-center sm:min-h-[540px]">
          {/* Glow Behind Tooth */}
          <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-200/10 blur-[80px] sm:h-96 sm:w-96" />

          {/* Decorative Rings */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{
              duration: 35,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute h-[300px] w-[300px] rounded-full border border-dashed border-emerald-100/20 sm:h-[440px] sm:w-[440px]"
          />

          <motion.div
            animate={{ rotate: -360 }}
            transition={{
              duration: 45,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute h-[240px] w-[240px] rounded-full border border-emerald-100/10 sm:h-[360px] sm:w-[360px]"
          />

          {/* Floating Bubbles */}
          <motion.img
            src="/images/bubble.png"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute -left-[10%] bottom-[40%] z-20 w-12 object-contain "
          />

          <motion.img
            src="/images/bubble.png"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute right-[45%] top-[2%] z-20 w-9 object-contain "
          />

          <motion.img
            src="/images/bubble.png"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute bottom-[24%] right-[2%] z-20 w-10 object-contain "
          />
          <motion.img
            src="/images/bubble.png"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute top-[5%] right-[25%] z-20 w-8 object-contain "
          />
          <motion.img
            src="/images/bubble.png"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute top-[15%] left-[2%] z-20 w-4 object-contain "
          />
          <motion.img
            src="/images/bubble.png"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute bottom-[5%] left-[25%] z-20 w-2 object-contain "
          />

          <motion.img
            src="/images/water-drop.png"
            alt=""
            aria-hidden="true"
            animate={{
              y: [0, -22, 0],
              rotate: [-8, 8, -8],
              opacity: [0.7, 1, 0.7],
            }}
            transition={{
              duration: 5.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="pointer-events-none absolute bottom-[15%] left-[10%] z-20 w-12 object-contain sm:w-20"
          />

          {/* Main 3D Tooth */}
          <motion.img
            src="/images/teeth.png"
            alt="Realistic 3D dental tooth"
            initial={{
              opacity: 0,
              scale: 0.7,
              y: 30,
            }}
            animate={{
              opacity: 1,
              scale: 1,
              y: [0, -15, 0],
              rotate: [1, 5, 0, -3, 1],
            }}
            transition={{
              opacity: { duration: 1 },
              scale: { duration: 1 },
              y: {
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              },
              rotate: {
                duration: 8,
                repeat: Infinity,
                ease: "easeInOut",
              },
            }}
            className="relative z-10 w-[35%] max-w-[430px] object-contain drop-shadow-[0_30px_60px_rgba(0,0,0,0.3)]"
          />

          {/* Decorative Sparkles */}
          <motion.div
            animate={{
              opacity: [0.3, 1, 0.3],
              scale: [0.8, 1.2, 0.8],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute right-[20%] top-[30%] z-20 text-[#A7E8C0]"
          >
            <Sparkles size={24} />
          </motion.div>

          <motion.div
            animate={{
              opacity: [0.2, 0.9, 0.2],
              scale: [0.7, 1.1, 0.7],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1,
            }}
            className="absolute bottom-[25%] left-[20%] z-20 text-emerald-200"
          >
            <Sparkles size={18} />
          </motion.div>
        </div>
      </div>

      {/* Clinic Image Showcase */}
      <div className="relative mx-auto max-w-7xl px-6 pb-10 md:px-10 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="group relative h-[280px] overflow-hidden rounded-[2rem] border border-white/10 shadow-2xl shadow-black/20 sm:h-[360px] lg:h-[420px]"
        >
          <img
            src="/images/dental-clinic.jpg"
            alt="Modern dental clinic interior"
            className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105"
          />

          {/* Image Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#052D27]/95 via-[#073B32]/30 to-transparent" />

          {/* Image Content */}
          <div className="absolute inset-x-0 bottom-0 flex flex-col justify-between gap-8 p-6 sm:flex-row sm:items-end sm:p-10">
            <div className="max-w-md">
              <span className="mb-3 inline-block text-xs font-semibold uppercase tracking-[0.25em] text-[#A7E8C0]">
                Your Smile, Our Priority
              </span>

              <h2 className="text-2xl font-semibold leading-tight sm:text-3xl lg:text-4xl">
                A Better Experience.
                <span className="block text-[#A7E8C0]">A Brighter Smile.</span>
              </h2>
            </div>

            {/* Trust Indicators */}
            <div className="grid grid-cols-2 gap-3 sm:flex sm:gap-4">
              <div className="min-w-[125px] rounded-2xl border border-white/15 bg-[#073B32]/65 p-4 backdrop-blur-md">
                <div className="mb-2 flex items-center gap-2 text-[#A7E8C0]">
                  <Star size={17} fill="currentColor" />
                  <span className="text-lg font-bold">4.9/5</span>
                </div>
                <p className="text-xs text-white/75">Patient Satisfaction</p>
              </div>

              <div className="min-w-[125px] rounded-2xl border border-white/15 bg-[#073B32]/65 p-4 backdrop-blur-md">
                <div className="mb-2 flex items-center gap-2 text-[#A7E8C0]">
                  <Heart size={17} />
                  <span className="text-lg font-bold">10k+</span>
                </div>
                <p className="text-xs text-white/75">Happy Smiles</p>
              </div>

              <div className="col-span-2 min-w-[125px] rounded-2xl border border-white/15 bg-[#073B32]/65 p-4 backdrop-blur-md sm:col-span-1">
                <div className="mb-2 flex items-center gap-2 text-[#A7E8C0]">
                  <ShieldCheck size={17} />
                  <span className="text-lg font-bold">Expert</span>
                </div>
                <p className="text-xs text-white/75">Dental Professionals</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
