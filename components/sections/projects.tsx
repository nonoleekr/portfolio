import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ProjectCard } from "@/components/cards/project-card";
import { SwipeItem, SwipeRow } from "@/components/layout/swipe-row";
import { getFeaturedProjects } from "@/data/projects";

export function Projects() {
  return (
    <section id="projects" className="screen-section border-y bg-secondary/30 max-md:min-h-0 max-md:py-12">
      <div className="container max-w-6xl">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-2xl font-bold tracking-tight sm:text-4xl">Projects</h2>
          <Link href="/projects" className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline">All projects <ArrowUpRight className="size-4" /></Link>
        </div>
        <SwipeRow className="md:grid md:grid-cols-3 md:gap-4 lg:gap-5">
          {getFeaturedProjects().map((project) => <SwipeItem key={project.slug} className="max-md:w-[78%]"><ProjectCard project={project} /></SwipeItem>)}
        </SwipeRow>
      </div>
    </section>
  );
}
