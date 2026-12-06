"use client";

import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Code2, ExternalLink } from "lucide-react";
import type { ReactNode } from "react";
import { useLocale } from "@/components/providers/locale-provider";
import { ProjectArchitecture } from "@/components/projects/project-architecture";
import { ProjectGallery } from "@/components/projects/project-gallery";
import { ProjectVideo } from "@/components/projects/project-video";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { Stagger, StaggerItem } from "@/components/ui/motion";
import type { Project } from "@/types/project";

function DetailSection({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return <section id={id} className="scroll-mt-28 space-y-4" aria-labelledby={`${id}-title`}><h2 id={`${id}-title`} className="text-xl font-semibold tracking-tight sm:text-2xl">{title}</h2>{children}</section>;
}

export function ProjectDetails({ project }: { project: Project }) {
  const { locale, dictionary } = useLocale();
  const copy = dictionary.projects;
  const details = copy.details;

  return (
    <main className="pb-20 sm:pb-28">
      <Container size="wide">
        <div className="py-7 sm:py-10">
          <Link href="/#projects" className="inline-flex min-h-10 items-center gap-2 rounded-md text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"><ArrowLeft size={16} aria-hidden="true" />{details.back}</Link>
        </div>

        <div className="space-y-12 sm:space-y-16">
          <header className="max-w-5xl rounded-[2rem] border border-border/70 bg-gradient-to-br from-primary/[0.045] via-surface to-background p-6 shadow-sm shadow-foreground/[0.03] sm:p-10 lg:p-12">
            <div className="flex flex-wrap gap-2"><Badge>{project.status[locale]}</Badge>{project.categories.map((category) => <Badge key={category} variant="outline">{copy.categories[category]}</Badge>)}</div>
            <h1 className="mt-6 text-balance text-4xl font-semibold leading-[1.08] tracking-[-0.05em] sm:text-5xl lg:text-6xl">{project.shortName}</h1>
            <p className="mt-4 max-w-4xl text-pretty text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">{project.description[locale]}</p>
            <dl className="mt-8 grid gap-5 rounded-2xl border border-border/80 bg-background/80 p-5 sm:grid-cols-2 sm:p-6 lg:grid-cols-4">
              {[[details.year, String(project.year)], [details.projectType, project.projectType[locale]], [details.institution, project.institution], [details.hostOrganization, project.hostOrganization]].map(([label, value]) => <div key={label}><dt className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{label}</dt><dd className="mt-1 font-medium">{value}</dd></div>)}
            </dl>
          </header>

          <nav aria-label={details.contents} className="rounded-2xl border border-border bg-surface p-4 sm:p-5">
            <p className="mb-3 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">{details.contents}</p>
            <ul className="flex flex-wrap gap-2">
              {[["project-video", details.video], ["project-overview", details.context], ["project-objectives", details.objectives], ["project-features", details.features], ["project-architecture", details.architecture], ["project-technologies", details.technologies], ["project-challenges", details.challenges], ["project-gallery", details.gallery], ["project-contribution", details.contribution]].map(([id, label]) => <li key={id}><a href={`#${id}`} className="inline-flex min-h-10 items-center rounded-full border border-border px-3.5 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/30 hover:bg-primary/[0.06] hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:text-sm">{label}</a></li>)}
            </ul>
          </nav>

          <DetailSection id="project-video" title={details.video}>
            {project.links.youtubeId && project.links.youtube ? <ProjectVideo videoId={project.links.youtubeId} watchUrl={project.links.youtube} title={`${copy.videoPlayer.play}: ${project.shortName}`} fallbackImage={project.cover.src} labels={copy.videoPlayer} /> : <p className="rounded-2xl border border-border bg-surface-muted p-5 text-sm leading-6 text-muted-foreground">{locale === "fr" ? "Aucune vidéo de démonstration n'est publiée pour ce projet." : "No demo video is published for this project."}</p>}
          </DetailSection>

          <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
            <DetailSection id="project-overview" title={details.context}><p className="leading-7 text-muted-foreground">{project.context[locale]}</p><div className="border-l-2 border-primary/35 pl-4"><h3 className="font-semibold">{details.problem}</h3><p className="mt-2 leading-7 text-muted-foreground">{project.problem[locale]}</p><p className="mt-3 text-sm leading-6 text-muted-foreground">{project.analysisMethod[locale]}</p></div></DetailSection>
          </div>

          <DetailSection id="project-objectives" title={details.objectives}><ul className="grid gap-3 sm:grid-cols-2">{project.objectives.map((objective) => <li key={objective[locale]} className="flex gap-3 rounded-xl border border-border bg-surface p-4 text-sm leading-6"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" /><span>{objective[locale]}</span></li>)}</ul></DetailSection>

          <DetailSection id="project-features" title={details.features}>
            <div className="grid gap-5 lg:grid-cols-3">{project.featureGroups.map((group) => <Card key={group.id} variant="bento"><h3 className="font-semibold">{copy.featureGroups[group.id]}</h3><ul className="mt-4 space-y-3">{group.features.map((feature) => <li key={feature[locale]} className="flex gap-2 text-sm leading-6 text-muted-foreground"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />{feature[locale]}</li>)}</ul></Card>)}</div>
          </DetailSection>

          <DetailSection id="project-architecture" title={details.architecture}><ProjectArchitecture project={project} locale={locale} labels={copy.architecture} /></DetailSection>

          <DetailSection id="project-technologies" title={details.technologies}>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{project.technologyGroups.map((group) => <Card key={group.id} variant="bento"><h3 className="font-semibold">{copy.technologyGroups[group.id]}</h3><div className="mt-4 flex flex-wrap gap-2">{group.technologies.map((technology) => <Badge key={technology} variant="outline" className="font-mono">{technology}</Badge>)}</div></Card>)}</div>
          </DetailSection>

          <DetailSection id="project-challenges" title={details.challenges}>
            <Stagger className="grid gap-3 lg:grid-cols-2">{project.challenges.map((challenge) => <StaggerItem key={challenge.id}><Card variant="bento" className="h-full"><h3 className="text-sm font-semibold text-muted-foreground">{details.challenge}</h3><p className="mt-2 leading-6">{challenge.problem[locale]}</p><h4 className="mt-5 text-sm font-semibold text-primary">{details.solution}</h4><p className="mt-2 text-sm leading-6 text-muted-foreground">{challenge.solution[locale]}</p></Card></StaggerItem>)}</Stagger>
          </DetailSection>

          {project.gallery && project.gallery.length > 0 && <div id="project-gallery" className="scroll-mt-28"><ProjectGallery images={project.gallery} locale={locale} title={details.gallery} openImageLabel={details.openImage} labels={copy.gallery} categoryLabels={copy.gallery.categories} /></div>}

          <div id="project-contribution" className="scroll-mt-28 grid gap-8 lg:grid-cols-2">
            <DetailSection id="project-my-contribution" title={details.contribution}><ul className="space-y-3">{project.contribution.map((item) => <li key={item[locale]} className="flex gap-3 leading-7 text-muted-foreground"><span className="mt-3 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />{item[locale]}</li>)}</ul></DetailSection>
            <DetailSection id="project-limitations" title={details.limitations}><ul className="space-y-3">{project.limitations.map((item) => <li key={item[locale]} className="flex gap-3 leading-7 text-muted-foreground"><span className="mt-3 size-1.5 shrink-0 rounded-full bg-border" aria-hidden="true" />{item[locale]}</li>)}</ul></DetailSection>
          </div>

          <div className="flex flex-wrap gap-3 border-t border-border pt-8">
            <ButtonLink href={project.links.github} target="_blank" rel="noreferrer"><Code2 size={16} aria-hidden="true" />{details.github}<ArrowUpRight size={14} aria-hidden="true" /></ButtonLink>
            {project.links.youtube && <ButtonLink href={project.links.youtube} target="_blank" rel="noreferrer" variant="outline"><ExternalLink size={15} aria-hidden="true" />{details.youtube}</ButtonLink>}
          </div>
        </div>
      </Container>
    </main>
  );
}
