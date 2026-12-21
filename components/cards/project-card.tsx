import Image from "next/image";
import { ArrowUpRight, Check, Github } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { Project } from "@/types";
import { withBasePath } from "@/lib/utils";

const statusLabel: Record<Project["status"], string> = {
  completed: "Completed",
  "in-progress": "In progress",
  concept: "Concept",
};

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Card className="group flex h-full min-w-0 flex-col overflow-hidden rounded-xl bg-card shadow-sm transition-shadow hover:shadow-md">
      {project.image && (
        <div className="relative aspect-[16/10] overflow-hidden border-b bg-secondary">
          <Image
            src={withBasePath(project.image)}
            alt={project.imageAlt ?? project.title}
            fill
            sizes="(min-width: 1024px) 360px, (min-width: 768px) 50vw, 100vw"
            className="object-contain transition-transform duration-300 group-hover:scale-[1.02]"
          />
        </div>
      )}
      <CardContent className="flex flex-1 flex-col gap-4 p-5">
        <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
          <span className="font-medium">{project.tags[0]}</span><span aria-hidden>·</span>
          <span>{project.year}</span><span aria-hidden>·</span>
          <span>{statusLabel[project.status]}</span>
        </div>
        <div>
          <h3 className="text-xl font-semibold tracking-tight">{project.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{project.description}</p>
        </div>
        {project.contribution && (
          <div className="rounded-lg border-l-2 border-primary bg-secondary/60 p-3">
            <p className="text-xs font-semibold text-foreground">My contribution</p>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{project.contribution}</p>
          </div>
        )}
        <ul className="space-y-2 text-sm text-muted-foreground">
          {project.features.slice(0, 3).map((feature) => <li key={feature} className="flex items-start gap-2"><Check aria-hidden className="mt-0.5 size-4 shrink-0 text-primary" />{feature}</li>)}
        </ul>
        <div className="flex flex-wrap gap-1.5">
          {project.tech.map((t) => <Badge key={t} variant="secondary" className="font-normal">{t}</Badge>)}
        </div>
        <div className="mt-auto flex flex-wrap items-center gap-2 border-t pt-4">
          {project.github && <Button variant="outline" size="sm" asChild><a href={project.github} target="_blank" rel="noreferrer" aria-label={`Source code for ${project.title}`}><Github className="size-4" /> Source code</a></Button>}
          {project.demo && <Button size="sm" asChild><a href={project.demo} target="_blank" rel="noreferrer" aria-label={`Live demo of ${project.title}`}>Live demo <ArrowUpRight className="size-4" /></a></Button>}
        </div>
      </CardContent>
    </Card>
  );
}
