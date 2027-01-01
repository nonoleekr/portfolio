import { personal } from "@/data/personal";

export interface Service {
  title: string;
  description: string;
  icon: "website" | "improve" | "app" | "video" | "design" | "automate";
  /** Real work that backs the offer, or a way to ask for it. */
  proof: { label: string; href: string };
  /** Not ready for visitors: shows in local previews, never on the live site. */
  draft?: boolean;
}

const email = (subject: string) => `mailto:${personal.social.email}?subject=${encodeURIComponent(subject)}`;

export const servicesEmail = email("I'd like your help with something");

const allServices: Service[] = [
  {
    icon: "website",
    title: "Build you a website",
    description: "A personal site, a landing page or an online store that works on every screen.",
    proof: { label: "See a store I built", href: "https://cartiva-demo.onrender.com/" },
  },
  {
    icon: "improve",
    title: "Improve your website",
    description: "Clearer pages, better search and a layout that's easy to use on a phone.",
    proof: { label: "Try my search filters", href: "/demos/search-filters.html" },
  },
  {
    icon: "app",
    title: "Build you an app",
    description: "A mobile app with accounts and saved data that keeps working offline.",
    proof: { label: "Try EduQuest", href: "https://eduquest-quiz-2026.web.app" },
  },
  {
    icon: "video",
    title: "Make you AI motion videos",
    description: "Short vertical videos with motion graphics, an AI voice and captions.",
    proof: { label: "Ask for a sample", href: email("AI motion video sample") },
    draft: true,
  },
  {
    icon: "design",
    title: "Design for you",
    description: "Slides, banners and covers that get your message across at a glance.",
    proof: { label: "Ask for a sample", href: email("Design sample") },
  },
  {
    icon: "automate",
    title: "Automate your busywork",
    description: "Alerts, record keeping and checks that run themselves, with you in control.",
    proof: { label: "See how I did it for a club", href: "/#experience" },
  },
];

// The live site is built by GitHub Actions; a preview on a computer is not.
const isLiveBuild = process.env.GITHUB_ACTIONS === "true";

export const services = allServices.filter((service) => !(service.draft && isLiveBuild));
