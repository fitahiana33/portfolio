"use client";

import Link from "next/link";
import { ArrowUpRight, BriefcaseBusiness, CalendarDays, CodeXml, MapPin } from "lucide-react";
import { useLocale } from "@/components/providers/locale-provider";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { FadeUp } from "@/components/ui/motion";
import { SectionHeading } from "@/components/ui/section-heading";
import { experience } from "@/data/experience";

export function Experience() {
  const { dictionary } = useLocale();
  const copy = dictionary.experience;

  return (
    <section id="experience" aria-label={copy.title} className="scroll-mt-24 border-t border-border/70 py-20 sm:scroll-mt-28 sm:py-28 lg:py-32">
      <Container size="wide">
        <FadeUp>
          <SectionHeading eyebrow={copy.eyebrow} title={copy.title} description={copy.description} />
        </FadeUp>

        <div className="relative mt-10 pl-7 sm:mt-14 sm:pl-10">
          <div aria-hidden="true" className="absolute bottom-8 left-[9px] top-3 w-px bg-border sm:left-[13px]" />
          <span aria-hidden="true" className="absolute left-0 top-2 flex size-5 items-center justify-center rounded-full border-4 border-background bg-primary sm:size-7" />

          <Card variant="bento" className="relative min-w-0 border-primary/15 bg-gradient-to-br from-primary/[0.035] via-surface to-surface p-5 sm:p-9">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="primary">{copy.contractTypeLabel}: {copy.contractTypes[experience.contractTypeKey]}</Badge>
                  <Badge variant="outline">{copy.duration.replace("{months}", String(experience.durationMonths))}</Badge>
                </div>
                <h3 className="mt-4 text-xl font-semibold tracking-tight sm:text-2xl">{copy.role}</h3>
                <p className="mt-1 text-lg font-medium text-primary">{experience.company}</p>
              </div>
              <div className="grid shrink-0 gap-2 text-sm text-muted-foreground sm:text-right">
                <span className="inline-flex items-center gap-2 sm:justify-end"><CalendarDays size={16} aria-hidden="true" />{copy.period}</span>
                <span className="inline-flex items-center gap-2 sm:justify-end"><MapPin size={16} aria-hidden="true" />{copy.locations[experience.locationKey]}</span>
              </div>
            </div>

            <div className="mt-8 grid gap-7 border-t border-border pt-7 lg:grid-cols-2 lg:gap-10">
              <section aria-labelledby="experience-company-activities">
                <h4 id="experience-company-activities" className="flex items-center gap-2 text-sm font-semibold"><BriefcaseBusiness size={16} className="text-primary" aria-hidden="true" />{copy.companyActivitiesTitle}</h4>
                <ul className="mt-4 space-y-3">
                  {experience.companyActivityKeys.map((key) => <li key={key} className="flex gap-3 text-sm leading-6 text-muted-foreground"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />{copy.activities[key]}</li>)}
                </ul>
              </section>

              <section aria-labelledby="experience-project-activities">
                <h4 id="experience-project-activities" className="flex items-center gap-2 text-sm font-semibold"><CodeXml size={17} className="text-primary" aria-hidden="true" />{copy.projectActivitiesTitle}</h4>
                <ul className="mt-4 space-y-3">
                  {experience.projectActivityKeys.map((key) => <li key={key} className="flex gap-3 text-sm leading-6 text-muted-foreground"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />{copy.activities[key]}</li>)}
                </ul>
                <Link href={experience.projectHref} className="mt-5 inline-flex min-h-10 items-center gap-2 rounded-lg text-sm font-medium text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                  {copy.viewProject}<ArrowUpRight size={16} aria-hidden="true" />
                </Link>
              </section>
            </div>

            <div className="mt-7 border-t border-border pt-6">
              <h4 className="text-sm font-semibold">{copy.technologiesTitle}</h4>
              <div className="mt-3 flex flex-wrap gap-2">{experience.technologies.map((technology) => <Badge key={technology} variant="outline" className="font-mono text-[11px]">{technology}</Badge>)}</div>
            </div>
          </Card>
        </div>
      </Container>
    </section>
  );
}
