"use client";

import { useLocale } from "@/components/providers/locale-provider";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export function ProjectNotFound() {
  const { dictionary } = useLocale();
  const copy = dictionary.projects.notFound;

  return (
    <main className="flex min-h-[65svh] items-center py-16">
      <Container size="narrow">
        <p className="font-mono text-sm text-primary">404</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">{copy.title}</h1>
        <p className="mt-4 leading-7 text-muted-foreground">{copy.description}</p>
        <ButtonLink href="/#projects" className="mt-7">{copy.back}</ButtonLink>
      </Container>
    </main>
  );
}
