import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { ProjectDetails } from "@/components/projects/project-details";
import { MotionProvider } from "@/components/ui/motion";
import { defaultLocale } from "@/config/i18n";
import { getProjectBySlug, projects } from "@/data/projects";

export const ensureStatic = "shell";
export const instant = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return { title: "Project not found" };
  }

  return {
    title: `${project.title[defaultLocale]} — Portfolio de Fitahiana`,
    description: project.description[defaultLocale],
    openGraph: {
      title: `${project.title[defaultLocale]} — Portfolio de Fitahiana`,
      description: project.description[defaultLocale],
      type: "article",
    },
  };
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) notFound();

  return (
    <MotionProvider>
      <Navbar />
      <Suspense fallback={<ProjectPageFallback />}>
        <ProjectDetails project={project} />
      </Suspense>
      <Footer />
    </MotionProvider>
  );
}

function ProjectPageFallback() {
  return (
    <main className="min-h-[60svh]" aria-hidden="true">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <div className="h-4 w-36 animate-pulse rounded bg-surface-muted" />
        <div className="mt-8 h-12 max-w-3xl animate-pulse rounded bg-surface-muted" />
        <div className="mt-4 h-6 max-w-2xl animate-pulse rounded bg-surface-muted" />
        <div className="mt-12 aspect-video animate-pulse rounded-2xl bg-surface-muted" />
      </div>
    </main>
  );
}
