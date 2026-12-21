import type { Metadata } from "next";

import { buildMetadata } from "@/lib/seo";
import { ProjectsExplorer } from "@/components/sections/projects-explorer";

export const metadata: Metadata = buildMetadata({
  title: "Projects",
  description: "All projects — AI, cybersecurity, mobile, and web work.",
});

export default function ProjectsPage() {
  return (
    <div className="container max-w-6xl py-12 sm:py-16">
      <div className="max-w-2xl">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">All projects</h1>
        <p className="mt-4 text-muted-foreground">
          Search and filter by technology or category.
        </p>
      </div>

      <ProjectsExplorer />
    </div>
  );
}
