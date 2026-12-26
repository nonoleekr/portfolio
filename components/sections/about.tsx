import Link from "next/link";
import { ArrowUpRight, Check, GraduationCap } from "lucide-react";
import { Reveal } from "@/components/animations/reveal";
import { Card, CardContent } from "@/components/ui/card";
import { education } from "@/data/experience";

export function About() {
  return (
    <section id="about" className="screen-section">
      <div className="container max-w-6xl">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Education</h2>
          <Link href="/resume#education" className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline">Details <ArrowUpRight className="size-4" /></Link>
        </div>
        <div className="grid gap-4 md:min-h-[clamp(20rem,calc(100svh-16rem),30rem)] md:grid-cols-2">
          {education.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.06}>
              <Card className="h-full rounded-2xl">
                <CardContent className="flex h-full flex-col gap-5 p-5 sm:p-6 lg:p-8">
                  <div className="flex items-center justify-between gap-3">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary lg:size-14"><GraduationCap aria-hidden className="size-6 lg:size-8" /></span>
                    {item.gpa && <div className="text-right"><p className="text-3xl font-bold tabular-nums tracking-tight lg:text-5xl">{item.gpa}</p><p className="mt-1 text-xs text-muted-foreground lg:text-sm">CGPA</p></div>}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold leading-snug lg:text-2xl">{item.degree}</h3>
                    <p className="mt-1 text-sm text-muted-foreground lg:text-base">{item.institution}</p>
                  </div>
                  {item.highlights && (
                    <ul className="space-y-2.5 text-sm lg:text-base">
                      {item.highlights.map((highlight) => (
                        <li key={highlight} className="flex gap-2.5"><Check aria-hidden className="mt-0.5 size-4 shrink-0 text-primary lg:mt-1" />{highlight}</li>
                      ))}
                    </ul>
                  )}
                  <p className="mt-auto border-t pt-3 text-xs text-muted-foreground lg:pt-4 lg:text-sm">{item.startDate} – {item.endDate}</p>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}