import Image from "next/image";

import { cn, withBasePath } from "@/lib/utils";
import type { SkillItem } from "@/types";

export function SkillIcon({ skill, className, loading = "lazy" }: { skill: SkillItem; className?: string; loading?: "eager" | "lazy" }) {
  return (
    <Image src={withBasePath(`/images/skills/${skill.icon}.svg`)} alt="" width={16} height={16}
      loading={loading} className={cn("size-4 shrink-0 object-contain", className)} />
  );
}
