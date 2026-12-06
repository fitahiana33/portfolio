import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Code2, ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { Locale } from "@/config/i18n";
import type { Project } from "@/types/project";

type ProjectCardCopy = {
  featured: string;
  imageLabel: string;
  viewProject: string;
  viewSource: string;
  viewDemo: string;
  caseStudy: string;
  problem: string;
  contribution: string;
  categories: Record<Project["categories"][number], string>;
  details: { year: string };
};

export function ProjectCard({ project, locale, copy }: { project: Project; locale: Locale; copy: ProjectCardCopy }) {
  return (
    <article>
      <Card variant="bento" className="group overflow-hidden border-border/80 bg-surface p-0 shadow-[0_24px_70px_-48px_rgba(15,23,42,0.28)] transition-all duration-300 hover:border-primary/30 hover:shadow-2xl hover:shadow-foreground/[0.08]">
        <Link
          href={`/projects/${project.slug}`}
          aria-label={`${copy.viewProject}: ${project.shortName}`}
          className="relative block aspect-[16/10] overflow-hidden border-b border-border bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring sm:aspect-[2/1]"
        >
          <Image src={project.cover.src} alt={project.cover.alt[locale]} fill sizes="(max-width: 1023px) 100vw, 90vw" className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]" />
          <Badge className="absolute left-4 top-4 border border-border/80 bg-surface/95 text-foreground shadow-sm backdrop-blur sm:left-6 sm:top-6">{copy.imageLabel}</Badge>
          <span aria-hidden="true" className="absolute bottom-4 right-4 flex size-11 items-center justify-center rounded-full border border-white/30 bg-background/90 text-foreground shadow-lg backdrop-blur transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:bottom-6 sm:right-6"><ArrowUpRight size={19} /></span>
        </Link>

        <div className="grid gap-8 p-6 sm:p-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16 lg:p-12">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="primary">{copy.featured}</Badge>
              <Badge variant="outline">{copy.details.year}: {project.year}</Badge>
              {project.categories.map((category) => <Badge key={category} variant="outline">{copy.categories[category]}</Badge>)}
            </div>
            <h3 className="mt-5 text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">{project.shortName}</h3>
            <p className="mt-3 max-w-2xl text-base leading-7 text-muted-foreground">{project.description[locale]}</p>

            <div className="mt-7 border-l-2 border-primary/35 pl-4">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-primary">{copy.problem}</p>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{project.problem[locale]}</p>
            </div>

            <div className="mt-7 flex flex-wrap gap-2">
              {project.featuredTechnologies.map((technology) => <Badge key={technology} variant="outline" className="bg-background font-mono text-[11px]">{technology}</Badge>)}
            </div>
          </div>

          <div className="flex min-w-0 flex-col border-t border-border pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-primary">{copy.caseStudy}</p>
            <h4 className="mt-3 text-xl font-semibold tracking-tight">{copy.contribution}</h4>
            <ul className="mt-4 space-y-3">
              {project.contribution.slice(0, 3).map((item) => <li key={item[locale]} className="flex gap-3 text-sm leading-6 text-muted-foreground"><span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />{item[locale]}</li>)}
            </ul>

            <div className="mt-7 flex flex-wrap gap-2.5">
              <ButtonLink href={`/projects/${project.slug}`} size="md">{copy.viewProject}<ArrowUpRight size={16} aria-hidden="true" /></ButtonLink>
              {project.links.youtube && <ButtonLink href={project.links.youtube} target="_blank" rel="noreferrer" variant="outline" size="md"><ExternalLink size={15} aria-hidden="true" />{copy.viewDemo}</ButtonLink>}
              <ButtonLink href={project.links.github} target="_blank" rel="noreferrer" variant="ghost" size="md" aria-label={`${copy.viewSource}: ${project.shortName}`}><Code2 size={16} aria-hidden="true" />{copy.viewSource}</ButtonLink>
            </div>
          </div>
        </div>
      </Card>
    </article>
  );
}
