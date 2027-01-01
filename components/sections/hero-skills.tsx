import { SkillIcon } from "@/components/ui/skill-icon";
import { featuredSkills } from "@/data/skills";
import { cn } from "@/lib/utils";
import type { SkillItem } from "@/types";
import styles from "./skill-marquee.module.css";

const pill = "inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-secondary px-3 py-1.5 text-sm font-medium text-secondary-foreground";

function PillContent({ skill }: { skill: SkillItem }) {
  return <><SkillIcon skill={skill} loading="eager" />{skill.name}</>;
}

export function HeroSkills() {
  return (
    // 407px is the width of the original TypeScript-to-Dart row of pills.
    <div data-whale-avoid className="mx-auto mt-4 max-w-[407px] md:mx-0">
      <div aria-hidden="true" className={cn(styles.marquee, "motion-reduce:hidden")}>
        <div className={cn(styles.viewport, styles.hardEdge)}>
          <div className={styles.track}>
            {[0, 1].map((copy) => (
              <div key={copy} className={styles.group}>
                {featuredSkills.map((skill) => (
                  <span key={skill.name} className={pill}><PillContent skill={skill} /></span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Screen readers get one plain list; it is also what shows when motion is reduced. */}
      <ul aria-label="Skills" className="sr-only motion-reduce:not-sr-only">
        {featuredSkills.map((skill) => (
          <li key={skill.name} className={cn(pill, "motion-reduce:mb-2 motion-reduce:mr-2")}><PillContent skill={skill} /></li>
        ))}
      </ul>
    </div>
  );
}
