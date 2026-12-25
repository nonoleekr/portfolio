import Link from "next/link";
import { Github, Linkedin, Mail } from "lucide-react";
import { personal } from "@/data/personal";
import { navItems } from "@/lib/nav";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-border">
      <div className="container flex max-w-6xl flex-col gap-4 pb-24 pt-6 sm:gap-5 min-[1500px]:pb-6 lg:flex-row lg:items-center lg:justify-between">
        <Link href="/#top" className="text-sm font-semibold tracking-tight">© {year} {personal.name}</Link>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-4 gap-y-2">
          {navItems.map((item) => <Link key={item.href} href={item.href} className="text-xs font-medium text-muted-foreground hover:text-foreground">{item.label}</Link>)}
        </nav>
        <div className="flex items-center gap-4">
          <a href={personal.social.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="text-muted-foreground hover:text-foreground"><Github className="size-[18px]" /></a>
          <a href={personal.social.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="text-muted-foreground hover:text-foreground"><Linkedin className="size-[18px]" /></a>
          <a href={`mailto:${personal.social.email}`} aria-label="Email" className="text-muted-foreground hover:text-foreground"><Mail className="size-[18px]" /></a>
        </div>
      </div>
    </footer>
  );
}