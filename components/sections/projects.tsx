import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ProjectCard } from "@/components/cards/project-card";
import { Button } from "@/components/ui/button";
import { getFeaturedProjects } from "@/data/projects";

export function Projects() {
  return (
    <section id="projects" className="scroll-mt-24 border-y bg-secondary/30 py-12 sm:py-16">
      <div className="container max-w-6xl">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Selected projects</h2>
            <p className="mt-2 max-w-2xl text-muted-foreground">Real applications spanning full-stack development, networking and mobile.</p>
          </div>
          <Button variant="outline" asChild><Link href="/projects">All projects <ArrowUpRight className="size-4" /></Link></Button>
        </div>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {getFeaturedProjects().map((project) => <ProjectCard key={project.slug} project={project} />)}
        </div>
      </div>
    </section>
  );
}
