import Link from "next/link";
import { ArrowUpRight, BriefcaseBusiness, Wallet } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { experience } from "@/data/experience";
import { LoopVideo } from "@/components/media/loop-video";
import { withBasePath } from "@/lib/utils";

export function Experience() {
  const relevant = experience.filter((item) => item.type === "internship" || item.type === "volunteer");
  return (
    <section id="experience" className="screen-section">
      <div className="container max-w-6xl">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Experience</h2>
          <Link href="/resume#experience" className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline">Full experience <ArrowUpRight className="size-4" /></Link>
        </div>
        <div className="grid gap-4 min-[900px]:grid-cols-2">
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
                  {item.previewVideo && (
                    <figure className="min-w-0 space-y-2">
                      <div className="aspect-[16/11] w-full overflow-hidden rounded-lg border pt-7 min-[900px]:max-h-[max(12rem,calc(100svh-28.5rem))] bg-secondary/40">
                        <LoopVideo preview={item.previewVideo} buttonClassName="left-[2px] -top-[25px]" />
                      </div>
                      <figcaption className="flex flex-wrap items-center justify-between gap-1 text-xs text-muted-foreground">
                        <span>Sample prototype</span>
                        {item.previewVideo.sampleUrl && (
                          <a href={withBasePath(item.previewVideo.sampleUrl)} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-medium text-primary hover:underline">
                            Try sample <ArrowUpRight aria-hidden className="size-3.5" />
                          </a>
                        )}
                      </figcaption>
                    </figure>
                  )}
                  {item.metrics && (
                    <dl className="grid grid-cols-2 gap-2 sm:grid-cols-3 min-[900px]:flex-1 min-[900px]:grid-cols-1 min-[900px]:grid-rows-3">
                      {item.metrics.map((metric) => (
                        <div key={metric.label} className="flex min-w-0 flex-col rounded-xl bg-secondary/60 px-2.5 py-3 last:col-span-2 sm:last:col-span-1 min-[900px]:flex-row min-[900px]:items-center min-[900px]:justify-between min-[900px]:gap-4 min-[900px]:px-4">
                          <dt className="order-2 mt-1 text-xs leading-snug text-muted-foreground min-[900px]:mt-0 min-[900px]:text-right min-[900px]:text-sm">{metric.label}</dt>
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
