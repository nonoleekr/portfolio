import Link from "next/link";
import { ArrowUpRight, BrainCircuit, Code2, LayoutTemplate, Server, ShieldHalf, Wrench, type LucideIcon } from "lucide-react";
import { SwipeItem, SwipeRow } from "@/components/layout/swipe-row";
import { Card, CardContent } from "@/components/ui/card";
import { SkillIcon } from "@/components/ui/skill-icon";
import { featuredLanguages, skillCategories } from "@/data/skills";

const icons: Record<string, LucideIcon> = { Code2, LayoutTemplate, Server, BrainCircuit, ShieldHalf, Wrench };
const featuredSkills: Record<string, string[]> = {
  languages: featuredLanguages,
  frontend: ["React", "Next.js", "Flutter", "Tailwind CSS"],
  backend: ["Node.js", "Express", "REST APIs", "PostgreSQL", "SQLite"],
  "ai-ml": ["TensorFlow", "TensorFlow Lite", "OpenAI APIs", "RAG"],
  cybersecurity: ["Wireshark", "Burp Suite", "Ghidra", "SQLMap"],
  tools: ["Git", "Docker", "GitHub Actions", "Vitest", "Playwright"],
};

export function Skills() {
  return (
    <section id="skills" className="screen-section border-b bg-secondary/20 max-md:min-h-0 max-md:py-12">
      <div className="container max-w-6xl">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Technical skills</h2>
          <Link href="/resume#skills" className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline">All skills <ArrowUpRight className="size-4" /></Link>
        </div>
        <SwipeRow className="md:grid md:grid-cols-3 md:gap-3">
          {skillCategories.map((category) => {
            const Icon = icons[category.icon] ?? Code2;
            const byName = new Map(category.skills.map((skill) => [skill.name, skill]));
            const skills = (featuredSkills[category.id] ?? Array.from(byName.keys()).slice(0, 5)).flatMap((name) => byName.get(name) ?? []);
            const remaining = category.skills.length - skills.length;
            return (
              <SwipeItem key={category.id} className="max-md:w-64">
                <Card className="h-full rounded-2xl">
                  <CardContent className="flex h-full flex-col gap-3 p-4">
                    <div className="flex items-center gap-3">
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary"><Icon aria-hidden className="size-5" /></span>
                      <h3 className="font-semibold">{category.title}</h3>
                    </div>
                    <div className="flex flex-wrap items-center gap-1.5">
                      {skills.map((skill) => (
                        <span key={skill.name} className="inline-flex items-center gap-1.5 rounded-md bg-secondary px-2 py-1 text-xs">
                          <SkillIcon skill={skill} className="size-3.5" />
                          {skill.name}
                        </span>
                      ))}
                      {remaining > 0 && <Link href="/resume#skills" className="rounded-md px-2 py-1 text-xs font-semibold text-primary hover:underline" aria-label={`View ${remaining} more ${category.title} skills`}>+{remaining}</Link>}
                    </div>
                  </CardContent>
                </Card>
              </SwipeItem>
            );
          })}
        </SwipeRow>
      </div>
    </section>
  );
}
