"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

import { Reveal } from "@/components/animations/reveal";
import { ProjectCard } from "@/components/cards/project-card";
import { Button } from "@/components/ui/button";
import { getFeaturedProjects } from "@/data/projects";
import { staggerContainer } from "@/lib/animations";

export function Projects() {
  const featured = getFeaturedProjects();

  return (
    <section id="projects" className="scroll-mt-24 pb-20 pt-8 sm:pb-28 sm:pt-12">
      <div className="container">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Featured work</h2>
        </Reveal>

        <motion.div
          variants={staggerContainer(0.08)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="mx-auto mt-8 grid max-w-5xl gap-6 md:grid-cols-2"
        >
          {featured.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </motion.div>

        <Reveal className="mt-12 flex justify-center">
          <Button variant="outline" size="lg" asChild>
            <Link href="/projects">
              View all projects <ArrowRight className="size-4" />
            </Link>
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
