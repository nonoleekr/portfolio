import Link from "next/link";
import { ArrowRight, ArrowUpRight, Clapperboard, Globe, Mail, Palette, Smartphone, Sparkles, Workflow, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { services, servicesEmail, type Service } from "@/data/services";
import { cn, withBasePath } from "@/lib/utils";

const icons: Record<Service["icon"], LucideIcon> = {
  website: Globe,
  improve: Sparkles,
  app: Smartphone,
  video: Clapperboard,
  design: Palette,
  automate: Workflow,
};

const proofLink = "nav-link after:hidden inline-flex items-center gap-1.5 py-1 text-sm font-medium";

function Proof({ title, proof }: Pick<Service, "title" | "proof">) {
  const name = `${proof.label}: ${title}`;
  if (proof.href.startsWith("/#")) {
    return <Link href={proof.href} aria-label={name} className={proofLink}>{proof.label} <ArrowRight aria-hidden className="size-4" /></Link>;
  }
  if (proof.href.startsWith("mailto:")) {
    return <a href={proof.href} aria-label={name} className={proofLink}>{proof.label} <Mail aria-hidden className="size-4" /></a>;
  }
  const href = proof.href.startsWith("/") ? withBasePath(proof.href) : proof.href;
  return <a href={href} target="_blank" rel="noreferrer" aria-label={name} className={proofLink}>{proof.label} <ArrowUpRight aria-hidden className="size-4" /></a>;
}

export function Services() {
  return (
    <section id="services" className="screen-section border-t">
      <div className="container max-w-6xl">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-4 lg:mb-7">
          <div>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">What <span className="text-primary">I can</span> do for you</h2>
            <p className="mt-2 text-sm text-muted-foreground sm:text-base">More customers, more sales or more free time? Tell me what you&apos;re after, and I&apos;ll build towards it.</p>
          </div>
          <Button size="lg" asChild><a href={servicesEmail}><Mail className="size-4" /> Tell me what you need</a></Button>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-6 lg:gap-4">
          {/* Three cards to a row. With five, the last two share the second row evenly, so no gap is left. */}
          {services.map(({ icon, title, description, proof }) => {
            const Icon = icons[icon];
            return (
              <Card key={title} className={cn("h-full rounded-2xl lg:col-span-2", services.length === 5 && "last:sm:col-span-2 lg:[&:nth-child(n+4)]:col-span-3")}>
                <CardContent className="flex h-full gap-4 p-4 sm:flex-col sm:gap-3 sm:p-5">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary sm:size-11"><Icon aria-hidden className="size-5 sm:size-6" /></span>
                  <div className="flex min-w-0 flex-1 flex-col items-start">
                    <h3 className="text-lg font-semibold leading-snug tracking-tight lg:text-xl">{title}</h3>
                    <p className="mb-2 mt-1 text-sm text-muted-foreground">{description}</p>
                    <div className="mt-auto"><Proof title={title} proof={proof} /></div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
