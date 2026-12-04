"use client";

import { useLocale } from "@/components/providers/locale-provider";
import { ProjectCard } from "@/components/projects/project-card";
import { Container } from "@/components/ui/container";
import { FadeUp } from "@/components/ui/motion";
import { SectionHeading } from "@/components/ui/section-heading";
import { projects } from "@/data/projects";

export function Projects() {
  const { dictionary, locale } = useLocale();
  const copy = dictionary.projects;

  return (
    <section id="projects" aria-label={copy.title} className="scroll-mt-24 border-t border-border/70 py-20 sm:scroll-mt-28 sm:py-28 lg:py-32">
      <Container size="wide">
        <FadeUp>
          <SectionHeading eyebrow={copy.eyebrow} title={copy.title} description={copy.description} />
        </FadeUp>

        <div className="mt-10 sm:mt-14">
          {projects.map((project) => <ProjectCard key={project.id} project={project} locale={locale} copy={copy} />)}
        </div>
      </Container>
    </section>
  );
}
