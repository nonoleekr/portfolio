"use client";

import * as React from "react";
import { Search, X } from "lucide-react";
import { ProjectCard } from "@/components/cards/project-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { getAllTags, projects } from "@/data/projects";

export function ProjectsExplorer() {
  const [query, setQuery] = React.useState("");
  const [activeTag, setActiveTag] = React.useState<string | null>(null);
  const tags = getAllTags();
  const search = query.trim().toLowerCase();
  const filtered = projects.filter((p) => {
    const matchesQuery = !search || [p.title, p.description, p.contribution ?? "", ...p.features, ...p.tech, ...p.tags].some((text) => text.toLowerCase().includes(search));
    return matchesQuery && (!activeTag || p.tags.includes(activeTag));
  });

  return (
    <div className="mt-8">
      <div className="flex flex-col gap-4">
        <div className="relative max-w-lg">
          <Search aria-hidden className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Search projects" placeholder="Search projects by name or technology" className="pl-10" />
        </div>
        <div className="flex flex-wrap items-center gap-2" aria-label="Filter projects">
          <Button size="sm" variant={activeTag === null ? "default" : "outline"} aria-pressed={activeTag === null} onClick={() => setActiveTag(null)}>All</Button>
          {tags.map((tag) => (
            <Button key={tag} size="sm" variant={activeTag === tag ? "default" : "outline"} aria-pressed={activeTag === tag} onClick={() => setActiveTag(tag === activeTag ? null : tag)}>{tag}</Button>
          ))}
          {(activeTag || query) && (
            <Button variant="ghost" size="sm" onClick={() => { setActiveTag(null); setQuery(""); }}><X className="size-3.5" /> Clear</Button>
          )}
        </div>
      </div>
      <p aria-live="polite" className="mb-4 mt-8 text-sm text-muted-foreground">{filtered.length} {filtered.length === 1 ? "project" : "projects"}</p>
      {filtered.length === 0 ? (
        <p className="rounded-lg border p-8 text-center text-muted-foreground">No projects match your filters.</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {filtered.map((project) => <ProjectCard key={project.slug} project={project} />)}
        </div>
      )}
    </div>
  );
}
