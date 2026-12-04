"use client";

import Link from "next/link";
import { ArrowUpRight, BookOpenCheck, CalendarDays, GraduationCap } from "lucide-react";
import { useLocale } from "@/components/providers/locale-provider";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { FadeUp } from "@/components/ui/motion";
import { SectionHeading } from "@/components/ui/section-heading";
import { education } from "@/data/education";

export function Education() {
  const { dictionary } = useLocale();
  const copy = dictionary.education;

  return (
    <section id="education" aria-label={copy.title} className="scroll-mt-24 border-t border-border/70 bg-surface/45 py-20 sm:scroll-mt-28 sm:py-28 lg:py-32">
      <Container size="wide">
        <FadeUp>
          <SectionHeading eyebrow={copy.eyebrow} title={copy.title} description={copy.description} />
        </FadeUp>

        <Card variant="bento" className="mt-10 overflow-hidden border-border/80 p-0 sm:mt-14">
          <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
            <div className="border-b border-border bg-primary/[0.035] p-6 sm:p-8 lg:border-b-0 lg:border-r lg:p-10">
              <span className="flex size-12 items-center justify-center rounded-2xl border border-primary/20 bg-primary/10 text-primary"><GraduationCap size={23} strokeWidth={1.8} aria-hidden="true" /></span>
              <p className="mt-6 inline-flex items-center gap-2 font-mono text-xs text-muted-foreground"><CalendarDays size={15} aria-hidden="true" />{copy.academicYearLabel}: {education.academicYear}</p>
              <h3 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">{copy.program}</h3>
              <p className="mt-2 text-lg font-medium text-primary">{education.institution}</p>
              <p className="mt-4 text-sm leading-6 text-muted-foreground"><span className="font-medium text-foreground">{copy.optionLabel}: </span>{copy.option}</p>
              <div className="mt-6 border-t border-border pt-5">
                <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{copy.defenseLabel}</p>
                <p className="mt-1 font-medium">{copy.defenseDate}</p>
              </div>
            </div>

            <div className="p-6 sm:p-8 lg:p-10">
              <h4 className="flex items-center gap-2 font-semibold"><BookOpenCheck size={18} className="text-primary" aria-hidden="true" />{copy.domainsTitle}</h4>
              <div className="mt-5 flex flex-wrap gap-2">
                {education.topicKeys.map((key) => <Badge key={key} variant="outline" className="bg-background px-3 py-1.5 text-xs">{copy.domains[key]}</Badge>)}
              </div>
              <div className="mt-8 rounded-xl border border-border bg-background p-5">
                <p className="font-mono text-[11px] font-medium uppercase tracking-wide text-muted-foreground">{copy.finalProjectLabel}</p>
                <p className="mt-2 leading-6">{copy.finalProjectTitle}</p>
                <Link href={education.projectHref} className="mt-3 inline-flex min-h-10 items-center gap-2 rounded-lg text-sm font-medium text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                  {copy.viewProject}<ArrowUpRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </Card>
      </Container>
    </section>
  );
}
