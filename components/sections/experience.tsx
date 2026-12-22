import Link from "next/link";
import { ArrowUpRight, BriefcaseBusiness, Wallet } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { experience } from "@/data/experience";

export function Experience() {
  const relevant = experience.filter((item) => item.type === "internship" || item.type === "volunteer");
  return (
    <section id="experience" className="scroll-mt-24 py-9 sm:py-12">
      <div className="container max-w-6xl">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Experience</h2>
          <Link href="/resume#experience" className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline">Full experience <ArrowUpRight className="size-4" /></Link>
        </div>
        <div className="grid gap-4 min-[900px]:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
          {relevant.map((item) => {
            const Icon = item.type === "volunteer" ? Wallet : BriefcaseBusiness;
            return (
              <Card key={item.id} className="rounded-2xl">
                <CardContent className="flex h-full flex-col gap-4 p-5 sm:p-6">
                  <div className="flex items-start gap-3">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary"><Icon aria-hidden className="size-6" /></span>
                    <div className="min-w-0">
                      <h3 className="text-lg font-semibold">{item.title}</h3>
                      <p className="text-sm text-muted-foreground">{item.organization}</p>
                      <p className="mt-1 text-xs text-muted-foreground">{item.startDate} – {item.endDate}</p>
                    </div>
                  </div>
                  {item.summary && <p className="text-sm text-muted-foreground">{item.summary}</p>}
                  {item.metrics && (
                    <dl className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                      {item.metrics.map((metric) => (
                        <div key={metric.label} className="flex min-w-0 flex-col rounded-xl bg-secondary/60 px-2.5 py-3 last:col-span-2 sm:last:col-span-1">
                          <dt className="order-2 mt-1 text-xs leading-snug text-muted-foreground">{metric.label}</dt>
                          <dd title={metric.shortValue ? metric.value : undefined} className="order-1 text-xl font-bold tracking-tight tabular-nums text-primary lg:text-2xl">{metric.shortValue ?? metric.value}</dd>
                        </div>
                      ))}
                    </dl>
                  )}
                  {item.tech && <div className="mt-auto flex flex-wrap gap-1.5 border-t pt-3">{item.tech.map((tool) => <span key={tool} className="rounded-md bg-secondary px-2 py-1 text-xs">{tool}</span>)}</div>}
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
