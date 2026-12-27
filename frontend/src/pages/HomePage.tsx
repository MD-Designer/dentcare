import { MotionConfig } from "framer-motion";
import Hero from "@/shared/components/home/Hero";
import { StatsSection } from "./home/StatsSection";
import { TreatmentsSection } from "./home/TreatmentsSection";
import { WhyUsSection } from "./home/WhyUsSection";
import { HowItWorksSection } from "./home/HowItWorksSection";
import { DoctorsSection } from "./home/DoctorsSection";
import { TestimonialsSection } from "./home/TestimonialsSection";
import { FaqSection } from "./home/FaqSection";
import { CtaSection } from "./home/CtaSection";

const HomePage = () => {
  return (
    <MotionConfig reducedMotion="user">
      <Hero />
      <StatsSection />
      <TreatmentsSection />
      <WhyUsSection />
      <HowItWorksSection />
      <DoctorsSection />
      <TestimonialsSection />
      <FaqSection />
      <CtaSection />
    </MotionConfig>
  );
};

export default HomePage;