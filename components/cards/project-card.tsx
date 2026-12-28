import Image from "next/image";
import Link from "next/link";
import { LoopVideo } from "@/components/media/loop-video";
import { ArrowRight, ArrowUpRight, Github, Globe, Network, Smartphone, ShieldCheck, Code2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { Project } from "@/types";
import { cn, withBasePath } from "@/lib/utils";

const previewStyles: Record<string, string> = {
  netpulse: "from-slate-800 to-slate-950",
  cartiva: "from-emerald-50 to-emerald-100 dark:from-emerald-950 dark:to-emerald-900",
  eduquest: "from-indigo-50 to-amber-100 dark:from-indigo-950 dark:to-indigo-900",
};

export function ProjectCard({ project }: { project: Project }) {
  const Icon = project.tags.includes("Mobile") ? Smartphone : project.tags.includes("Networking") ? Network : project.tags.includes("Cybersecurity") ? ShieldCheck : project.tags.includes("Web") ? Globe : Code2;
  const href = project.demo ?? project.github;
  // Covers the whole preview. With a post it is the card's only link to it, so keyboards, screen readers and touch get it too.
  // Otherwise it repeats a button below, so it is hidden from keyboards and screen readers.
  const previewLink = project.post ? (
    <Link href={`/blog/${project.post}/`} aria-label={`Read more about building ${project.title}`} className="group/more absolute inset-0 z-10 rounded-t-2xl focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary">
      <span className="btn-gradient absolute bottom-3 right-3 inline-flex translate-y-1 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium opacity-0 shadow-md transition-[opacity,transform] duration-200 group-hover/preview:translate-y-0 group-hover/preview:opacity-100 group-focus-visible/more:translate-y-0 group-focus-visible/more:opacity-100 [@media(hover:none)]:translate-y-0 [@media(hover:none)]:opacity-100 motion-reduce:transform-none motion-reduce:transition-none">
        Read more <ArrowRight aria-hidden className="size-3.5" />
      </span>
    </Link>
  ) : href && <a href={href} target="_blank" rel="noreferrer" tabIndex={-1} aria-hidden className="absolute inset-0 z-10" />;
  return (
    <Card className="group flex h-full min-w-0 flex-col overflow-hidden rounded-2xl bg-card shadow-sm transition-shadow hover:shadow-md">
      {project.image ? (
        <div className={cn("group/preview relative aspect-[16/10] overflow-hidden border-b bg-gradient-to-br p-3 sm:p-4", project.previewVideo && "pt-7 sm:pt-7", previewStyles[project.slug] ?? "from-secondary to-muted")}>
          <div className={cn("relative h-full rounded-lg border border-black/10 shadow-lg", !project.previewVideo && "overflow-hidden")}>
            {project.previewVideo ? (
              <LoopVideo preview={project.previewVideo} className="rounded-[inherit]" buttonClassName="-left-1.5 -top-[25px]" />
            ) : (
              <Image src={withBasePath(project.image)} alt={project.imageAlt ?? project.title} fill sizes="(min-width: 1024px) 360px, (min-width: 768px) 33vw, 100vw" className="object-contain transition-transform duration-300 group-hover:scale-[1.025]" />
            )}
          </div>
          {previewLink}
        </div>
      ) : (
        <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden border-b bg-gradient-to-br from-primary/10 via-secondary to-secondary/40">
          <div aria-hidden className="absolute inset-0 bg-grid opacity-50" />
          <div className="relative flex size-20 items-center justify-center rounded-2xl border border-primary/20 bg-card text-primary shadow-sm"><Icon aria-hidden className="size-10" strokeWidth={1.45} /></div>
          {previewLink}
        </div>
      )}
      <CardContent className="flex flex-1 flex-col gap-3 p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-1 text-xs text-muted-foreground">
          <span>{project.tags[0]} · {project.year}</span>
          {project.status !== "completed" && <Badge variant="secondary" className="font-normal">{project.status === "in-progress" ? "In progress" : "Concept"}</Badge>}
        </div>
        <div>
          <h3 className="text-xl font-semibold tracking-tight">{project.title}</h3>
          <p className="mt-1.5 text-sm leading-normal text-muted-foreground">{project.description}</p>
          {project.contribution && <p className="mt-1.5 text-sm leading-normal">{project.contribution}</p>}
        </div>
        <div className="flex flex-wrap gap-1.5">
          {project.tech.map((tool) => <Badge key={tool} variant="secondary" className="font-normal">{tool}</Badge>)}
        </div>
        <div className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-2 border-t pt-3 xl:gap-x-5">
          {project.github && <a className="nav-link after:hidden inline-flex h-9 items-center gap-1.5 text-[13px] font-medium" href={project.github} target="_blank" rel="noreferrer" aria-label={`Source code for ${project.title}`}><Github className="size-4" /> Code</a>}
          {project.demo && <Button size="sm" asChild><a href={project.demo} target="_blank" rel="noreferrer" aria-label={`Live demo of ${project.title}`}>Demo <ArrowUpRight className="size-4" /></a></Button>}
        </div>
      </CardContent>
    </Card>
  );
}