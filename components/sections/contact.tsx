import { ArrowUpRight, Mail, Linkedin, Github, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { internship, personal } from "@/data/personal";
import { withBasePath } from "@/lib/utils";

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 border-t py-9 sm:py-12">
      <div className="container max-w-6xl">
        <div className="grid items-center gap-5 rounded-2xl border bg-gradient-to-br from-primary/5 to-card p-5 sm:p-7 md:grid-cols-[minmax(0,1fr)_auto]">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">Let&apos;s connect.</h2>
            <p className="mt-2 text-sm text-muted-foreground">Internship starting {internship.startDate} · {internship.area}</p>
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3 text-sm font-medium">
              <a href={personal.social.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground"><Linkedin className="size-4" /> LinkedIn</a>
              <a href={personal.social.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground"><Github className="size-4" /> GitHub</a>
              <a href={withBasePath(personal.resumeUrl)} download className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground"><Download className="size-4" /> Resume PDF</a>
            </div>
          </div>
          <Button size="lg" asChild><a href={`mailto:${personal.social.email}?subject=Software%20engineering%20internship`}><Mail className="size-4" /> Email me <ArrowUpRight className="size-4" /></a></Button>
        </div>
      </div>
    </section>
  );
}