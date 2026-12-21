import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowRight, Download, Github, Linkedin, MapPin } from "lucide-react";

import { Button } from "@/components/ui/button";
import { internship, personal } from "@/data/personal";
import { withBasePath } from "@/lib/utils";

export function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-grid opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div className="container max-w-6xl py-12 sm:py-16 lg:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_340px] lg:gap-16">
          <div>
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-600/20 bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
              <span aria-hidden className="size-2 rounded-full bg-emerald-500" />
              Available for internship · {internship.period}
            </p>
            <h1 className="text-balance text-5xl font-bold leading-[1.04] tracking-[-0.055em] sm:text-6xl lg:text-7xl">
              {personal.name}<span className="text-primary">.</span>
            </h1>
            <p className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl">Software &amp; mobile developer</p>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              I build full-stack applications, mobile experiences and network tools. I&apos;m a final-year Computer Science student at UCSI University, looking to contribute to a software engineering team.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button size="lg" asChild>
                <Link href="/#projects">Explore my work <ArrowDownRight className="size-4" /></Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <a href={withBasePath(personal.resumeUrl)} download><Download className="size-4" /> Resume PDF</a>
              </Button>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-medium">
              <a className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground" href={personal.social.github} target="_blank" rel="noreferrer"><Github className="size-4" /> GitHub</a>
              <a className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground" href={personal.social.linkedin} target="_blank" rel="noreferrer"><Linkedin className="size-4" /> LinkedIn</a>
              <Link className="inline-flex items-center gap-1 text-primary hover:underline" href="/#contact">Get in touch <ArrowRight className="size-4" /></Link>
            </div>
          </div>
          <aside className="rounded-2xl border bg-card p-5 shadow-sm sm:p-6" aria-label="Profile and internship information">
            <div className="flex items-center gap-4">
              <Image src={withBasePath(personal.avatar)} alt="Portrait of Ronald Lee" width={92} height={92} priority className="size-[84px] shrink-0 rounded-xl object-cover ring-1 ring-border sm:size-[92px]" />
              <div>
                <p className="text-lg font-semibold tracking-tight">{personal.name}</p>
                <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground"><MapPin className="size-4 shrink-0" /> Kuala Lumpur, Malaysia</p>
              </div>
            </div>
            <dl className="mt-5 divide-y divide-border border-t border-border text-sm">
              <div className="py-3"><dt className="text-xs text-muted-foreground">University</dt><dd className="mt-1 font-medium">UCSI University</dd></div>
              <div className="py-3"><dt className="text-xs text-muted-foreground">Specialization</dt><dd className="mt-1 font-medium">Mobile Computing &amp; Networking</dd></div>
              <div className="py-3"><dt className="text-xs text-muted-foreground">Internship interests</dt><dd className="mt-1 font-medium">{internship.roles}</dd></div>
              <div className="pt-3"><dt className="text-xs text-muted-foreground">Core stack</dt><dd className="mt-2 flex flex-wrap gap-1.5">{["TypeScript", "React", "Node.js", "Flutter", "Python"].map((tool) => <span key={tool} className="rounded-md bg-secondary px-2 py-1 text-xs font-medium text-secondary-foreground">{tool}</span>)}</dd></div>
            </dl>
          </aside>
        </div>
      </div>
    </section>
  );
}
