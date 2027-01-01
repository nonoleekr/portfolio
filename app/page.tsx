import { Hero } from "@/components/sections/hero";
import { SectionScroll } from "@/components/layout/section-scroll";
import { PixelRipple } from "@/components/visual/pixel-ripple";
import { PixelWhale } from "@/components/visual/pixel-whale";
import { Services } from "@/components/sections/services";
import { Skills } from "@/components/sections/skills";
import { Projects } from "@/components/sections/projects";
import { Experience } from "@/components/sections/experience";
import { Contact } from "@/components/sections/contact";

export default function HomePage() {
  return (
    <div className="relative isolate">
      <SectionScroll />
      <PixelWhale />
      <PixelRipple />
      <Hero />
      <Services />
      <Projects />
      <Skills />
      <Experience />
      <Contact />
    </div>
  );
}
