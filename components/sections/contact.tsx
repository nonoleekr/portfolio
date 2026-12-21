import { ArrowUpRight, Mail, Linkedin, Github, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { internship, personal } from "@/data/personal";
import { withBasePath } from "@/lib/utils";

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 py-12 sm:py-16">
      <div className="container max-w-6xl">
        <div className="grid gap-7 rounded-2xl border bg-card p-6 sm:p-10 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Let&apos;s work together.</h2>
            <p className="mt-3 max-w-xl text-muted-foreground">I&apos;m looking for a software engineering internship during {internship.period} in {internship.area}. If your team is hiring, I&apos;d love to hear from you.</p>
            <p className="mt-5 break-all text-lg font-semibold"><a className="hover:text-primary hover:underline" href={`mailto:${personal.social.email}`}>{personal.social.email}</a></p>
            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-3 text-sm font-medium">
              <a href={personal.social.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground"><Linkedin className="size-4" /> LinkedIn <ArrowUpRight className="size-3" /></a>
              <a href={personal.social.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground"><Github className="size-4" /> GitHub <ArrowUpRight className="size-3" /></a>
              <a href={withBasePath(personal.resumeUrl)} download className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground"><Download className="size-4" /> Resume PDF</a>
            </div>
          </div>
          <Button size="lg" asChild><a href={`mailto:${personal.social.email}?subject=Software%20engineering%20internship`}><Mail className="size-4" /> Email me <ArrowUpRight className="size-4" /></a></Button>
        </div>
      </div>
    </section>
  );
}
