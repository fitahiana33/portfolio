"use client";

import { Code2, MonitorSmartphone, Workflow } from "lucide-react";
import { useLocale } from "@/components/providers/locale-provider";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { FadeUp, Stagger, StaggerItem } from "@/components/ui/motion";
import { SectionHeading } from "@/components/ui/section-heading";
import { aboutHighlights } from "@/data/about";

const icons = { specialization: Code2, platforms: MonitorSmartphone, interests: Workflow } as const;

export function About() {
  const { dictionary } = useLocale();
  const about = dictionary.about;

  return (
    <section id="about" aria-label={about.title} className="scroll-mt-24 border-t border-border/70 py-12 sm:scroll-mt-28 sm:py-16 lg:py-24">
      <Container size="wide">
        <FadeUp>
          <SectionHeading eyebrow={about.eyebrow} title={about.title} description={about.description} />
        </FadeUp>

        <Stagger className="mt-8 grid overflow-hidden rounded-2xl border border-border bg-surface md:grid-cols-3 lg:mt-12">
          {aboutHighlights.map(({ id, icon }) => {
            const Icon = icons[icon];
            const copy = about.highlights[id];
            return (
              <StaggerItem key={id} className="border-b border-border last:border-b-0 md:border-b-0 md:border-r md:last:border-r-0">
                <Card variant="bento" className="group h-full min-h-48 rounded-none border-0 bg-transparent p-6 shadow-none md:p-8">
                  <span className="flex size-11 items-center justify-center rounded-xl bg-primary/[0.07] text-primary transition-colors group-hover:bg-primary/10">
                    <Icon size={20} strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <h3 className="mt-7 text-lg font-semibold tracking-tight">{copy.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{copy.description}</p>
                </Card>
              </StaggerItem>
            );
          })}
        </Stagger>
      </Container>
    </section>
  );
}
