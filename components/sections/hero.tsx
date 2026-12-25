import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowRight, Download, Github, GraduationCap, Linkedin, MapPin } from "lucide-react";

import { Button } from "@/components/ui/button";
import { internship, personal } from "@/data/personal";
import { featuredLanguages } from "@/data/skills";
import { withBasePath } from "@/lib/utils";

export function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-grid opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div className="container grid max-w-6xl items-center gap-8 py-9 sm:py-12 md:grid-cols-[minmax(0,1fr)_240px] lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-12 lg:py-14">
        <div className="min-w-0">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-600/20 bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
            <span aria-hidden className="size-2 shrink-0 rounded-full bg-emerald-500" />
            Available for internship starting {internship.startDate}
          </p>
          <h1 className="text-5xl font-bold leading-[1.04] tracking-[-0.055em] sm:text-6xl lg:text-7xl">
            {personal.name}<span className="text-primary">.</span>
          </h1>
          <p className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">Software Engineer</p>
          <ul aria-label="Programming languages" className="mt-4 flex flex-wrap gap-2">
            {featuredLanguages.map((language) => (
              <li key={language} className="rounded-full bg-secondary px-3 py-1.5 text-sm font-medium text-secondary-foreground">{language}</li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Button size="lg" className="h-11 px-4 sm:h-12 sm:px-7" asChild><Link href="/#projects">View projects <ArrowDownRight className="size-4" /></Link></Button>
            <a href={withBasePath(personal.resumeUrl)} download className="nav-link after:hidden mx-2 inline-flex items-center gap-2 py-1.5 text-[15px] font-medium sm:mx-4"><Download className="size-4" /> Resume PDF</a>
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm font-medium">
            <a className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground" href={personal.social.github} target="_blank" rel="noreferrer"><Github className="size-4" /> GitHub</a>
            <a className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground" href={personal.social.linkedin} target="_blank" rel="noreferrer"><Linkedin className="size-4" /> LinkedIn</a>
            <Link className="inline-flex items-center gap-1 text-primary hover:underline" href="/#contact">Contact <ArrowRight className="size-4" /></Link>
          </div>
        </div>
        <aside className="flex items-center gap-4 rounded-2xl border bg-card p-3 shadow-sm md:block md:p-4" aria-label="Profile">
          <div className="relative size-24 shrink-0 overflow-hidden rounded-xl bg-gradient-to-br from-blue-100 to-slate-100 dark:from-blue-950 dark:to-slate-900 md:aspect-square md:size-auto">
            <Image src={withBasePath(personal.avatar)} alt="Portrait of Ronald Lee" fill sizes="(min-width: 1024px) 268px, (min-width: 768px) 208px, 96px" priority className="object-cover" />
          </div>
          <div className="min-w-0 space-y-1.5 md:px-1 md:pb-1 md:pt-3">
            <p className="flex items-center gap-2 text-sm font-semibold"><GraduationCap aria-hidden className="size-4 shrink-0 text-primary" /> UCSI University</p>
            <p className="flex items-center gap-2 text-xs text-muted-foreground"><MapPin aria-hidden className="size-4 shrink-0" /> Kuala Lumpur, Malaysia</p>
          </div>
        </aside>
      </div>
    </section>
  );
}
