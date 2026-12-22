import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ProjectCard } from "@/components/cards/project-card";
import { getFeaturedProjects } from "@/data/projects";

export function Projects() {
  return (
    <section id="projects" className="scroll-mt-24 border-y bg-secondary/30 py-9 sm:py-12">
      <div className="container max-w-6xl">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-2xl font-bold tracking-tight sm:text-4xl">Selected projects</h2>
          <Link href="/projects" className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline">All projects <ArrowUpRight className="size-4" /></Link>
        </div>
        <div className="grid gap-4 md:grid-cols-3 lg:gap-5">
          {getFeaturedProjects().map((project) => <ProjectCard key={project.slug} project={project} />)}
        </div>
      </div>
    </section>
  );
}
