"use client";

import { BriefcaseBusiness, Code2, Compass, GraduationCap, MonitorSmartphone, Sparkles } from "lucide-react";
import { useLocale } from "@/components/providers/locale-provider";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { FadeUp, Stagger, StaggerItem } from "@/components/ui/motion";
import { SectionHeading } from "@/components/ui/section-heading";
import { aboutHighlights, aboutParagraphKeys } from "@/data/about";

const icons = {
  education: GraduationCap,
  company: BriefcaseBusiness,
  specialization: Code2,
  platforms: MonitorSmartphone,
  interests: Sparkles,
  opportunities: Compass,
} as const;

export function About() {
  const { dictionary } = useLocale();
  const about = dictionary.about;

  return (
    <section id="about" aria-label={about.title} className="scroll-mt-24 border-t border-border/70 py-20 sm:scroll-mt-28 sm:py-28 lg:py-32">
      <Container size="wide">
        <FadeUp>
          <SectionHeading eyebrow={about.eyebrow} title={about.title} description={about.description} />
        </FadeUp>

        <Stagger className="mt-10 grid auto-rows-fr grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
          <StaggerItem className="sm:col-span-2 lg:row-span-2">
            <Card variant="bento" className="h-full min-h-72 border-primary/15 bg-gradient-to-br from-primary/[0.055] via-surface to-surface p-6 sm:p-9">
              <Badge variant="primary" className="mb-5 font-mono text-[11px]">{about.eyebrow}</Badge>
              <div className="space-y-4 text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
                {aboutParagraphKeys.map((paragraph) => <p key={paragraph}>{about.paragraphs[paragraph]}</p>)}
              </div>
            </Card>
          </StaggerItem>

          {aboutHighlights.map((highlight) => {
            const Icon = icons[highlight.icon];
            const copy = about.highlights[highlight.id];
            const span = highlight.size === "wide" ? "sm:col-span-2" : "";

            return (
              <StaggerItem key={highlight.id} className={span}>
                <Card variant="bento" className="group relative flex h-full min-h-48 flex-col justify-between gap-8 overflow-hidden bg-surface/90 transition-all hover:-translate-y-1 hover:shadow-lg">
                  <span className="flex size-10 items-center justify-center rounded-xl border border-border bg-background text-primary transition-colors group-hover:border-primary/30 group-hover:bg-primary/5">
                    <Icon size={19} strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-base font-semibold tracking-tight">{copy.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">{copy.description}</p>
                  </div>
                </Card>
              </StaggerItem>
            );
          })}
        </Stagger>
      </Container>
    </section>
  );
}
