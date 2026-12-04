"use client";

import Image from "next/image";
import { ArrowDownRight, ArrowUpRight, BriefcaseBusiness, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { FadeUp } from "@/components/ui/motion";
import { useLocale } from "@/components/providers/locale-provider";
import { profile, profilePhotoFallback } from "@/data/profile";

export function Hero({ cvHref, portraitSrc }: { cvHref: string | null; portraitSrc: string }) {
  const { dictionary } = useLocale();
  const { hero } = dictionary;

  return (
    <section id="home" aria-labelledby="hero-title" className="relative isolate flex min-h-[calc(100svh-4.25rem)] items-center overflow-hidden py-12 sm:min-h-[calc(100svh-4.75rem)] sm:py-16 lg:py-20">
      <div className="portfolio-grid pointer-events-none absolute inset-x-0 top-0 -z-10 h-[85%] opacity-50" aria-hidden="true" />
      <Container size="wide">
        <div className="grid items-center gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
          <FadeUp className="order-1 lg:order-1" delay={0.04}>
            <div className="flex flex-col items-start">
              {profile.availability === "available" && <Badge role="status" variant="success" className="mb-7 gap-2 rounded-full border-success/20 bg-success-surface px-3.5 py-1.5 text-xs">
                <span aria-hidden="true" className="size-1.5 rounded-full bg-success" />
                {hero.availability}
              </Badge>}

              <p className="font-mono text-sm tracking-wide text-muted-foreground">{hero.greeting}</p>
              <h1 id="hero-title" className="mt-3 text-balance text-[3.4rem] font-semibold leading-[0.98] tracking-[-0.065em] sm:text-6xl lg:text-[5.5rem]">
                {profile.displayName}<span className="text-primary">.</span>
              </h1>
              <p className="mt-5 flex items-center gap-3 text-lg font-medium tracking-tight text-foreground sm:text-xl"><span className="h-px w-8 bg-primary" aria-hidden="true" />{hero.role}</p>
              <p className="mt-5 max-w-xl text-pretty text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">{hero.description}</p>

              <div className="mt-8 flex w-full flex-col gap-3 min-[420px]:w-auto min-[420px]:flex-row min-[420px]:flex-wrap">
                <ButtonLink href="#projects" aria-label={hero.projects} className="w-full min-[420px]:w-auto" size="lg">
                  {hero.projects}<ArrowUpRight size={17} aria-hidden="true" />
                </ButtonLink>
                <ButtonLink href="#contact" variant="outline" size="lg" className="w-full min-[420px]:w-auto">{hero.contact}<ArrowUpRight size={17} aria-hidden="true" /></ButtonLink>
                {cvHref && <ButtonLink href={cvHref} download="CV-Rakotonirina-Fitahiana.pdf" variant="ghost" size="lg" className="w-full min-[420px]:w-auto">{hero.cv}<ArrowDownRight size={17} aria-hidden="true" /></ButtonLink>}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
                <a
                  href={profile.links.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={hero.github}
                  className="inline-flex min-h-10 items-center gap-2 rounded-md text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span className="flex size-5 items-center justify-center rounded bg-white p-0.5 ring-1 ring-border/60"><Image src="/icons/skills/github.svg" alt="" width={16} height={16} aria-hidden="true" /></span> {dictionary.contact.github}
                </a>
                {profile.links.linkedin && (
                  <a href={profile.links.linkedin} target="_blank" rel="noreferrer" aria-label={hero.linkedin} className="inline-flex min-h-10 items-center gap-2 rounded-md text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"><BriefcaseBusiness size={18} aria-hidden="true" />{dictionary.contact.linkedin}</a>
                )}
              </div>

              <p className="mt-6 inline-flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin size={16} aria-hidden="true" /> {hero.locationPrefix} {profile.location}
              </p>
            </div>
          </FadeUp>

          <FadeUp className="order-2 mx-auto w-full max-w-[30rem] lg:order-2" delay={0.12}>
            <div className="relative px-3 pb-3 pt-3 sm:px-5 sm:pb-5">
              <div className="absolute inset-3 rounded-[2rem] bg-primary/[0.12] blur-2xl sm:inset-5" aria-hidden="true" />
              <div className="absolute -right-0 top-0 size-20 rounded-[1.75rem] border border-primary/20 sm:right-0 sm:size-28" aria-hidden="true" />
              <div className="relative aspect-[4/4.2] overflow-hidden rounded-[1.75rem] border border-border/80 bg-surface-muted shadow-2xl shadow-foreground/[0.12] ring-1 ring-white/50 dark:ring-white/5">
                <Image
                  src={portraitSrc}
                  alt={portraitSrc === profilePhotoFallback ? hero.portraitAlt : hero.portraitProfessionalAlt}
                  fill
                  priority
                  sizes="(max-width: 1023px) 80vw, 38vw"
                  className="object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-foreground/90 via-foreground/35 to-transparent p-5 pt-24 text-background sm:p-7 sm:pt-32">
                  <p className="font-mono text-[10px] font-medium uppercase tracking-[0.24em] opacity-75">FULL STACK · MADAGASCAR</p>
                  <p className="mt-2 text-xl font-medium tracking-tight">{profile.displayName}</p>
                </div>
              </div>

              <Card variant="bento" className="relative -mt-1 ml-3 border-border/80 bg-surface/95 p-4 shadow-xl shadow-foreground/[0.08] backdrop-blur sm:ml-6 sm:p-5">
                <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">{hero.technologyStack}</p>
                <div className="flex flex-wrap gap-2">
                  {profile.technologies.map((technology) => <Badge key={technology} variant="outline" className="bg-background px-2.5 py-1 font-mono text-[11px]">{technology}</Badge>)}
                </div>
              </Card>
            </div>
          </FadeUp>
        </div>
      </Container>
    </section>
  );
}
