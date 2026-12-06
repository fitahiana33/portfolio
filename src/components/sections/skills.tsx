"use client";

import Image from "next/image";
import { Boxes, Braces, CodeXml, Database, GitBranch, Smartphone, Workflow, Wrench } from "lucide-react";
import { useLocale } from "@/components/providers/locale-provider";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { FadeUp, Stagger, StaggerItem } from "@/components/ui/motion";
import { SectionHeading } from "@/components/ui/section-heading";
import { skills } from "@/data/skills";

const icons = {
  languages: Braces,
  frontend: CodeXml,
  backend: Boxes,
  mobile: Smartphone,
  databases: Database,
  devops: GitBranch,
  automation: Workflow,
  architecture: Wrench,
} as const;

const classificationVariants = {
  primary: "primary",
  practiced: "default",
  deepening: "outline",
} as const;

export function Skills() {
  const { dictionary } = useLocale();
  const copy = dictionary.skills;

  return (
    <section id="skills" aria-label={copy.title} className="scroll-mt-24 border-t border-border/70 bg-surface/45 py-12 sm:scroll-mt-28 sm:py-16 lg:py-24">
      <Container size="wide">
        <FadeUp>
          <SectionHeading eyebrow={copy.eyebrow} title={copy.title} description={copy.description} />
        </FadeUp>

        <Stagger className="mt-8 grid auto-rows-fr grid-cols-1 gap-4 md:grid-cols-2 lg:mt-12 lg:grid-cols-3">
          {skills.map((category) => {
            const Icon = icons[category.id];
            const categoryCopy = copy.categories[category.id];
            const span = category.size === "wide" ? "md:col-span-2" : "";

            return (
              <StaggerItem key={category.id} className={span}>
                <Card variant="bento" className="group h-full min-h-52 border-border/80 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/35 hover:shadow-xl hover:shadow-primary/[0.06]">
                  <div className="flex items-start gap-3">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-border bg-background text-primary transition-colors group-hover:border-primary/30 group-hover:bg-primary/5">
                      <Icon size={19} strokeWidth={1.8} aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-semibold tracking-tight">{categoryCopy.title}</h3>
                      <p className="mt-1 text-xs leading-5 text-muted-foreground">{categoryCopy.description}</p>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {category.skills.map((skill) => {
                      const skillName = skill.translationKey ? copy.items[skill.translationKey] : skill.name;

                      return (
                        <Badge
                          key={skill.name}
                          variant={skill.classification ? classificationVariants[skill.classification] : "outline"}
                          aria-label={skill.classification ? `${skillName} — ${copy.classification[skill.classification]}` : undefined}
                          className="gap-2 bg-background px-2.5 py-1.5 text-xs font-medium"
                        >
                          {skill.logo && <span className="flex size-5 shrink-0 items-center justify-center rounded bg-white p-0.5 ring-1 ring-border/60"><Image src={skill.logo} alt="" width={16} height={16} aria-hidden="true" className="size-full object-contain" /></span>}
                          {skillName}
                        </Badge>
                      );
                    })}
                  </div>
                </Card>
              </StaggerItem>
            );
          })}
        </Stagger>

        <p className="mt-5 max-w-3xl text-xs leading-5 text-muted-foreground sm:text-sm sm:leading-6">{copy.classificationNote}</p>
      </Container>
    </section>
  );
}
