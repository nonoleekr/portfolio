import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/animations/reveal";
import { TimelineItem } from "@/components/cards/timeline-item";
import { experience } from "@/data/experience";

export function Experience() {
  return (
    <section id="experience" className="scroll-mt-24 border-y bg-secondary/30 py-12 sm:py-16">
      <div className="container max-w-6xl">
        <Reveal className="max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Experience &amp; leadership</h2>
          <p className="mt-4 text-muted-foreground">
            Industry exposure, project coordination and student leadership.
          </p>
        </Reveal>

        <div className="relative mt-7 max-w-4xl space-y-6 before:absolute before:left-[17px] before:top-2 before:h-[calc(100%-16px)] before:w-px before:bg-border">
          {experience.filter((item) => item.type === "internship" || item.type === "volunteer").map((item, index) => (
            <TimelineItem key={item.id} item={item} index={index} />
          ))}
        </div>
        <Button variant="outline" className="mt-7" asChild><Link href="/resume">Full experience &amp; credentials</Link></Button>
      </div>
    </section>
  );
}
