"use client";

import Image from "next/image";
import { ArrowDownRight, ArrowUpRight, BriefcaseBusiness, Code2, MapPin } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { FadeUp } from "@/components/ui/motion";
import { useLocale } from "@/components/providers/locale-provider";
import { profile, profilePhotoFallback } from "@/data/profile";

export function Hero({ cvHref, portraitSrc }: { cvHref: string | null; portraitSrc: string }) {
  const { dictionary } = useLocale();
  const { hero } = dictionary;
  const hasPortrait = portraitSrc !== profilePhotoFallback;

  return (
    <section id="home" aria-labelledby="hero-title" className="relative isolate overflow-hidden border-b border-border/70">
      <div className="portfolio-grid pointer-events-none absolute inset-0 -z-10 opacity-30" aria-hidden="true" />
      <Container size="wide">
        <div className="grid gap-12 py-16 sm:py-20 lg:min-h-[min(760px,calc(100svh-76px))] lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-16 lg:py-24">
          <FadeUp>
            <div className="max-w-2xl">
              {profile.availability === "available" && <p role="status" className="inline-flex items-center gap-2.5 rounded-full border border-border bg-surface px-3.5 py-2 text-xs font-medium text-foreground shadow-sm"><span aria-hidden="true" className="size-2 rounded-full bg-success ring-4 ring-success/10" />{hero.availability}</p>}
              <p className="mt-9 text-base text-muted-foreground sm:mt-11 sm:text-lg">{hero.greeting}</p>
              <h1 id="hero-title" className="mt-2 break-words text-[clamp(3.2rem,9vw,6.75rem)] font-semibold leading-[0.95] tracking-[-0.075em]">{profile.displayName}<span className="text-primary">.</span></h1>
              <p className="mt-5 text-xl font-medium tracking-[-0.035em] text-primary sm:text-2xl lg:text-3xl">{hero.role}</p>
              <p className="mt-6 max-w-xl text-pretty text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">{hero.description}</p>

              <div className="mt-8 flex flex-col gap-3 min-[480px]:flex-row min-[480px]:flex-wrap sm:mt-10">
                <ButtonLink href="#projects" size="lg">{hero.projects}<ArrowUpRight size={17} aria-hidden="true" /></ButtonLink>
                <ButtonLink href="#contact" variant="outline" size="lg">{hero.contact}<ArrowUpRight size={17} aria-hidden="true" /></ButtonLink>
                {cvHref && <ButtonLink href={cvHref} download="CV-Rakotonirina-Fitahiana.pdf" variant="ghost" size="lg">{hero.cv}<ArrowDownRight size={17} aria-hidden="true" /></ButtonLink>}
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-border pt-5 text-sm text-muted-foreground">
                <span className="inline-flex min-h-10 items-center gap-2"><MapPin size={16} aria-hidden="true" />{profile.location}</span>
                <a href={profile.links.github} target="_blank" rel="noreferrer" aria-label={hero.github} className="inline-flex min-h-10 items-center gap-2 rounded-md font-medium transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"><Code2 size={17} aria-hidden="true" />GitHub <ArrowUpRight size={14} aria-hidden="true" /></a>
                {profile.links.linkedin && <a href={profile.links.linkedin} target="_blank" rel="noreferrer" aria-label={hero.linkedin} className="inline-flex min-h-10 items-center gap-2 rounded-md font-medium hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"><BriefcaseBusiness size={17} aria-hidden="true" />LinkedIn</a>}
              </div>
            </div>
          </FadeUp>

          <FadeUp delay={0.08} className="mx-auto w-full max-w-[470px] lg:ml-auto">
            <div className="hero-panel relative overflow-hidden rounded-[1.5rem] border border-border bg-surface p-3 shadow-[0_24px_70px_-36px_rgba(15,23,42,0.3)] sm:p-4">
              <div className="flex items-center justify-between px-2 pb-4 pt-1">
                <span className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground"><Code2 size={15} className="text-primary" aria-hidden="true" />{hero.role}</span>
                <span className="flex gap-1.5" aria-hidden="true"><span className="size-1.5 rounded-full bg-border" /><span className="size-1.5 rounded-full bg-border" /><span className="size-1.5 rounded-full bg-primary/60" /></span>
              </div>
              {hasPortrait ? (
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-surface-muted sm:aspect-[4/3.2]"><Image src={portraitSrc} alt={hero.portraitProfessionalAlt} fill priority sizes="(max-width: 1023px) 90vw, 38vw" className="object-cover" /></div>
              ) : (
                <div className="hero-identity relative flex aspect-[4/3] flex-col justify-between overflow-hidden rounded-xl border border-primary/10 p-6 sm:aspect-[4/3.2] sm:p-8">
                  <div aria-hidden="true" className="hero-orbit absolute right-[-12%] top-[-18%] size-[85%] rounded-full" />
                  <span aria-hidden="true" className="relative font-mono text-xs tracking-[0.18em] text-primary">&lt; / &gt;</span>
                  <div className="relative"><p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">{hero.role}</p><p className="mt-3 text-5xl font-semibold tracking-[-0.07em] sm:text-6xl">F<span className="text-primary">.</span></p></div>
                </div>
              )}
              <div className="px-2 pb-2 pt-5"><p className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-muted-foreground">{hero.technologyStack}</p><div className="mt-3 flex flex-wrap gap-2">{profile.technologies.map((technology) => <span key={technology} className="rounded-md border border-border bg-background px-2.5 py-1.5 text-xs font-medium text-foreground">{technology}</span>)}</div></div>
            </div>
          </FadeUp>
        </div>
      </Container>
    </section>
  );
}
