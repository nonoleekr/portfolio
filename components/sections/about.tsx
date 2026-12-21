import { GraduationCap, Sparkles, Target } from "lucide-react";

import { Reveal } from "@/components/animations/reveal";
import { Card, CardContent } from "@/components/ui/card";
import { education } from "@/data/experience";
import { personal } from "@/data/personal";

export function About() {
  return (
    <section id="about" className="scroll-mt-24 py-12 sm:py-16">
      <div className="container max-w-6xl">
        <Reveal className="max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">About me</h2>
        </Reveal>

        <div className="mt-7 grid gap-5 lg:grid-cols-5">
          <Reveal className="lg:col-span-2">
            <Card className="h-full">
              <CardContent className="flex h-full flex-col gap-6 p-8">
                <div className="flex items-center gap-2 text-primary">
                  <Sparkles className="size-5" />
                  <h3 className="font-semibold">Introduction</h3>
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">{personal.bio}</p>

                <div className="mt-2 flex items-center gap-2 text-primary">
                  <Target className="size-5" />
                  <h3 className="font-semibold">Career goals</h3>
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  I want to deepen my engineering skills through hands-on development, code reviews, testing and collaboration with a product team.
                </p>
              </CardContent>
            </Card>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-3">
            <Card className="h-full">
              <CardContent className="flex h-full flex-col gap-6 p-8">
                <div className="flex items-center gap-2 text-primary">
                  <GraduationCap className="size-5" />
                  <h3 className="font-semibold">Education</h3>
                </div>

                <ol className="relative space-y-8 border-l border-border pl-6">
                  {education.map((item) => (
                    <li key={item.id} className="relative">
                      <span className="absolute -left-[27px] top-1 size-3 rounded-full border-2 border-background bg-primary" />
                      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                        <h4 className="text-sm font-semibold">{item.degree}</h4>
                        <span className="text-xs text-muted-foreground">
                          {item.startDate} — {item.endDate}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {item.institution}
                        {item.field && ` · ${item.field}`}
                      </p>
                      {item.description && (
                        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                          {item.description}
                        </p>
                      )}
                      {item.courses && (
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {item.courses.map((course) => (
                            <span
                              key={course}
                              className="rounded-full bg-secondary px-2.5 py-1 text-xs text-secondary-foreground"
                            >
                              {course}
                            </span>
                          ))}
                        </div>
                      )}
                    </li>
                  ))}
                </ol>
              </CardContent>
            </Card>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
