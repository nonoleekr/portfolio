import { ArrowUpRight, Mail, Linkedin, Github, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { internship, personal } from "@/data/personal";
import { withBasePath } from "@/lib/utils";

const tile = "flex items-center gap-3 rounded-xl border bg-card px-4 py-3.5 text-sm font-medium transition-colors hover:border-primary/40 hover:text-primary lg:px-5 lg:py-5 lg:text-base";

export function Contact() {
  return (
    <section id="contact" className="screen-section screen-section-last border-t">
      <div className="container max-w-6xl">
        <div className="flex flex-col justify-between gap-8 rounded-2xl border bg-gradient-to-br from-primary/5 to-card p-5 sm:p-8 md:min-h-[clamp(18rem,calc(100svh-17rem),28rem)] lg:p-12">
          <div className="my-auto flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-4xl font-bold tracking-tight lg:text-6xl">Let&apos;s connect.</h2>
              <p className="mt-3 text-sm text-muted-foreground lg:mt-4 lg:text-lg">Internship starting {internship.startDate} · {internship.area}</p>
            </div>
            <Button size="lg" className="lg:h-14 lg:px-9 lg:text-base" asChild><a href={`mailto:${personal.social.email}?subject=Software%20engineering%20internship`}><Mail className="size-4" /> Email me <ArrowUpRight className="size-4" /></a></Button>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            <a href={personal.social.linkedin} target="_blank" rel="noreferrer" className={tile}><Linkedin aria-hidden className="size-5 text-primary" /> LinkedIn</a>
            <a href={personal.social.github} target="_blank" rel="noreferrer" className={tile}><Github aria-hidden className="size-5 text-primary" /> GitHub</a>
            <a href={withBasePath(personal.resumeUrl)} download className={tile}><Download aria-hidden className="size-5 text-primary" /> Resume PDF</a>
          </div>
        </div>
      </div>
    </section>
  );
}
