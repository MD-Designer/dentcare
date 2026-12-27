import {
  Activity,
  Baby,
  BadgeCheck,
  CalendarDays,
  ShieldCheck,
  Smile,
  Sparkles,
  Stethoscope,
  type LucideIcon,
} from "lucide-react";

export interface IconItem {
  icon: LucideIcon;
  title: string;
  text: string;
}

export interface Stat {
  value: number;
  suffix: string;
  label: string;
}

export interface Testimonial {
  name: string;
  role: string;
  text: string;
  rating: number;
}

export interface Faq {
  question: string;
  answer: string;
}

export const stats: Stat[] = [
  { value: 12000, suffix: "+", label: "Happy patients" },
  { value: 15, suffix: "+", label: "Years of experience" },
  { value: 25, suffix: "+", label: "Expert doctors" },
  { value: 98, suffix: "%", label: "Satisfaction rate" },
];

export const treatments: IconItem[] = [
  { icon: ShieldCheck, title: "Checkup & Cleaning", text: "A full exam and professional cleaning to keep problems away." },
  { icon: Sparkles, title: "Teeth Whitening", text: "Safe whitening for a brighter smile in a single visit." },
  { icon: Smile, title: "Orthodontics", text: "Braces and clear aligners planned around your lifestyle." },
  { icon: Activity, title: "Root Canal", text: "Gentle, pain-free treatment that saves your natural tooth." },
  { icon: Baby, title: "Kids Dentistry", text: "A friendly, calm environment that kids actually enjoy." },
  { icon: Stethoscope, title: "Dental Implants", text: "Long-lasting replacements that look and feel natural." },
];

export const whyUs: { title: string; text: string }[] = [
  { title: "Modern equipment", text: "Digital X-rays and the latest tools for accurate, comfortable care." },
  { title: "Experienced specialists", text: "Every doctor is a certified specialist in their field." },
  { title: "No waiting", text: "Choose a free time online and walk in at your slot." },
  { title: "Clear prices", text: "You always know the cost before treatment starts." },
];

export const steps: IconItem[] = [
  { icon: Stethoscope, title: "Choose your doctor", text: "Browse our specialists and pick the one you need." },
  { icon: CalendarDays, title: "Pick a free time", text: "Only the times that are really available are shown." },
  { icon: BadgeCheck, title: "Confirm and visit", text: "Your booking is saved. You can cancel any time." },
];

export const testimonials: Testimonial[] = [
  { name: "Sara M.", role: "Teeth whitening", text: "Booking took a minute and the visit was on time. My smile has never looked better.", rating: 5 },
  { name: "Ali R.", role: "Root canal", text: "I was very nervous, but the doctor explained everything and I felt no pain at all.", rating: 5 },
  { name: "Neda K.", role: "Mother of two", text: "My kids actually ask to go to the dentist now. Friendly staff and a calm clinic.", rating: 5 },
];

export const faqs: Faq[] = [
  { question: "How do I book an appointment?", answer: "Choose a doctor, pick a date and one of the free times, then confirm. It takes less than a minute." },
  { question: "Can I cancel or change my appointment?", answer: "Yes. Log in, open My Appointments and cancel. The time becomes available to others right away." },
  { question: "What are your opening hours?", answer: "We are open Saturday to Thursday, 09:00 to 17:00, with a lunch break between 12:00 and 14:00." },
  { question: "Is the first checkup free of charge?", answer: "The price of every service is shown before you book, so there are no surprises." },
  { question: "What should I bring to my visit?", answer: "Just yourself. If you have old X-rays or a list of medicines you take, bring them too." },
];