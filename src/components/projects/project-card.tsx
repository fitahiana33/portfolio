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
  categories: Record<Project["categories"][number], string>;
  details: { year: string };
};

export function ProjectCard({ project, locale, copy }: { project: Project; locale: Locale; copy: ProjectCardCopy }) {
  return (
    <article>
      <Card variant="bento" className="group grid overflow-hidden border-border/80 bg-surface p-0 transition-all duration-300 hover:-translate-y-1 hover:border-primary/35 hover:shadow-2xl hover:shadow-primary/[0.06] lg:grid-cols-[1.05fr_0.95fr]">
        <Link
          href={`/projects/${project.slug}`}
          aria-label={`${copy.viewProject}: ${project.shortName}`}
          className="relative block aspect-[16/10] overflow-hidden bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring lg:aspect-auto lg:min-h-[30rem]"
        >
          <Image src={project.cover.src} alt={project.cover.alt[locale]} fill sizes="(max-width: 1023px) 100vw, 55vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.025]" />
          <Badge className="absolute left-4 top-4 border border-border/80 bg-surface/95 text-foreground shadow-sm backdrop-blur">{copy.imageLabel}</Badge>
        </Link>

        <div className="flex flex-col justify-center p-5 sm:p-8 lg:p-10">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="primary">{copy.featured}</Badge>
            <Badge variant="outline">{copy.details.year}: {project.year}</Badge>
            {project.categories.map((category) => <Badge key={category} variant="outline">{copy.categories[category]}</Badge>)}
          </div>

          <h3 className="mt-5 text-2xl font-semibold tracking-tight sm:text-3xl">{project.shortName}</h3>
          <p className="mt-3 text-base leading-7 text-muted-foreground">{project.description[locale]}</p>

          <div className="mt-5 flex flex-wrap gap-2">
            {project.featuredTechnologies.map((technology) => <Badge key={technology} variant="default" className="font-mono text-[11px]">{technology}</Badge>)}
          </div>

          <div className="mt-7 flex flex-wrap gap-3">
            <ButtonLink href={`/projects/${project.slug}`} size="md">
              {copy.viewProject}<ArrowUpRight size={16} aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href={project.links.youtube} target="_blank" rel="noreferrer" variant="outline" size="md">
              <ExternalLink size={15} aria-hidden="true" />{copy.viewDemo}
            </ButtonLink>
            <ButtonLink href={project.links.github} target="_blank" rel="noreferrer" variant="ghost" size="md" aria-label={`${copy.viewSource}: ${project.shortName}`}>
              <Code2 size={16} aria-hidden="true" />{copy.viewSource}
            </ButtonLink>
          </div>
        </div>
      </Card>
    </article>
  );
}
