import { personal } from "@/data/personal";

export interface Service {
  /** Finishes the sentence "I can ...". */
  title: string;
  description: string;
  icon: "website" | "improve" | "app" | "video" | "design" | "automate";
  /** Real work that backs the offer, or a way to ask for it. */
  proof: { label: string; href: string };
}

const email = (subject: string) => `mailto:${personal.social.email}?subject=${encodeURIComponent(subject)}`;

export const servicesEmail = email("I'd like your help with something");

export const services: Service[] = [
  {
    icon: "website",
    title: "build you a website",
    description: "A personal site, a landing page or an online store that works on every screen.",
    proof: { label: "See a store I built", href: "https://cartiva-demo.onrender.com/" },
  },
  {
    icon: "improve",
    title: "improve your website",
    description: "Clearer pages, better search and a layout that's easy to use on a phone.",
    proof: { label: "Try my search filters", href: "/demos/search-filters.html" },
  },
  {
    icon: "app",
    title: "build you an app",
    description: "A mobile app with accounts and saved data that keeps working offline.",
    proof: { label: "Try EduQuest", href: "https://eduquest-quiz-2026.web.app" },
  },
  {
    icon: "video",
    title: "make you AI motion videos",
    description: "Short vertical videos with motion graphics, an AI voice and captions.",
    proof: { label: "Ask for a sample", href: email("AI motion video sample") },
  },
  {
    icon: "design",
    title: "design for you",
    description: "Slides, banners and covers that get your message across at a glance.",
    proof: { label: "Ask for a sample", href: email("Design sample") },
  },
  {
    icon: "automate",
    title: "automate your busywork",
    description: "Alerts, record keeping and checks that run themselves, with you in control.",
    proof: { label: "See how I did it for a club", href: "/#experience" },
  },
];
