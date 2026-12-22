import { Hero } from "@/components/sections/hero";
import { PixelRipple } from "@/components/visual/pixel-ripple";
import { About } from "@/components/sections/about";
import { Skills } from "@/components/sections/skills";
import { Projects } from "@/components/sections/projects";
import { Experience } from "@/components/sections/experience";
import { Contact } from "@/components/sections/contact";

export default function HomePage() {
  return (
    <div className="relative isolate">
      <PixelRipple />
      <Hero />
      <Projects />
      <About />
      <Skills />
      <Experience />
      <Contact />
    </div>
  );
}
