import Link from "next/link";
import { ArrowUpRight, GraduationCap } from "lucide-react";
import { Reveal } from "@/components/animations/reveal";
import { Card, CardContent } from "@/components/ui/card";
import { education } from "@/data/experience";

export function About() {
  return (
    <section id="about" className="scroll-mt-24 py-9 sm:py-12">
      <div className="container max-w-6xl">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Education</h2>
          <Link href="/resume#education" className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline">Details <ArrowUpRight className="size-4" /></Link>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {education.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.06}>
              <Card className="h-full rounded-2xl">
                <CardContent className="flex h-full flex-col gap-4 p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-3">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary"><GraduationCap aria-hidden className="size-6" /></span>
                    {item.gpa && <div className="text-right"><p className="text-2xl font-bold tabular-nums tracking-tight">{item.gpa}</p><p className="text-xs text-muted-foreground">CGPA</p></div>}
                  </div>
                  <div>
                    <h3 className="font-semibold leading-snug">{item.degree}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{item.institution}</p>
                  </div>
                  <p className="mt-auto border-t pt-3 text-xs text-muted-foreground">{item.startDate} – {item.endDate}</p>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}