"use client";

import { useState } from "react";
import Image from "next/image";
import { Pause, Play } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { skillCategories } from "@/data/skills";
import { withBasePath } from "@/lib/utils";
import type { SkillItem } from "@/types";
import styles from "./resume-skills.module.css";

const rows = [skillCategories.slice(0, 3), skillCategories.slice(3)].map(
  (categories) => categories.flatMap((category) => category.skills)
);

function SkillIcon({ skill, className }: { skill: SkillItem; className: string }) {
  return (
    <Image src={withBasePath(`/images/skills/${skill.icon}.svg`)} alt="" width={16} height={16}
      loading="eager" className={`${className} shrink-0 object-contain`} />
  );
}

export function ResumeSkills() {
  const [expanded, setExpanded] = useState(false);
  const [paused, setPaused] = useState(false);

  return (
    <>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-lg font-semibold">Skills</h2>
        <div className="flex items-center gap-1 motion-reduce:hidden">
          {!expanded && (
            <Button type="button" variant="ghost" size="icon" className="size-8 text-muted-foreground"
              aria-label={paused ? "Play skill marquee" : "Pause skill marquee"}
              onClick={() => setPaused((value) => !value)}>
              {paused ? <Play /> : <Pause />}
            </Button>
          )}
          <Button type="button" variant="ghost" size="sm" className="h-8 px-3 text-primary"
            aria-expanded={expanded} aria-controls="resume-skill-list"
            onClick={() => setExpanded((value) => !value)}>
            {expanded ? "Show less" : "View all"}
          </Button>
        </div>
      </div>

      {!expanded && (
        <div aria-hidden="true" className={`${styles.marquee} space-y-2 motion-reduce:hidden`}
          data-paused={paused}>
          {rows.map((skills, index) => (
            <div key={index} className={styles.viewport}>
              <div className={`${styles.track} ${index === 1 ? styles.reverse : ""}`}>
                {[0, 1].map((copy) => (
                  <div key={copy} className={styles.group}>
                    {skills.map((skill) => (
                      <Badge key={skill.name} variant="secondary" className="shrink-0 gap-2 whitespace-nowrap px-3 py-1.5 text-sm font-normal">
                        <SkillIcon skill={skill} className="size-4" />
                        {skill.name}
                      </Badge>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      <div id="resume-skill-list" className={`${expanded ? "block" : "hidden motion-reduce:block"} space-y-4`}>
        {skillCategories.map((category) => (
          <div key={category.id}>
            <p className="mb-2 text-sm font-medium text-muted-foreground">{category.title}</p>
            <div className="flex flex-wrap gap-1.5">
              {category.skills.map((skill) => (
                <Badge key={skill.name} variant="secondary" className="gap-1.5 font-normal">
                  <SkillIcon skill={skill} className="size-3.5" />
                  {skill.name}
                </Badge>
              ))}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
