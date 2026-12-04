import { ArrowUpRight, Code2, Download, Mail, Terminal } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { IconButton } from "@/components/ui/icon-button";
import { FadeIn, FadeUp, MotionProvider, Stagger, StaggerItem } from "@/components/ui/motion";
import { SectionHeading } from "@/components/ui/section-heading";
import { Separator } from "@/components/ui/separator";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Design System · Portfolio",
  robots: { index: false, follow: false },
};

const swatches = [
  ["Background", "bg-background", "--background"], ["Surface", "bg-surface", "--surface"],
  ["Foreground", "bg-foreground", "--foreground"], ["Primary", "bg-primary", "--primary"],
  ["Muted", "bg-muted-foreground", "--muted-foreground"], ["Border", "bg-border", "--border"],
  ["Success", "bg-success", "--success"], ["Error", "bg-error", "--error"], ["Warning", "bg-warning", "--warning"],
] as const;

export default function DesignSystemPage() {
  return (
    <MotionProvider>
      <main className="min-h-screen bg-background py-10 sm:py-16">
        <Container size="wide">
          <FadeUp className="flex flex-col gap-8">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
              <div className="max-w-2xl">
                <p className="mb-3 font-mono text-xs font-medium uppercase tracking-[0.18em] text-primary">Portfolio · UI kit v1</p>
                <h1 className="text-balance text-4xl font-semibold tracking-tight sm:text-5xl">Design system</h1>
                <p className="mt-4 max-w-xl text-pretty text-base leading-7 text-muted-foreground">Une base visuelle claire, accessible et cohérente pour présenter un profil Full Stack avec une grille Bento.</p>
              </div>
              <ThemeToggle />
            </div>
            <Separator />

            <section aria-label="Couleurs sémantiques" className="space-y-5">
              <SectionHeading eyebrow="Fondations" title="Couleurs sémantiques" description="Les mêmes tokens s’adaptent automatiquement au thème sélectionné." />
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
                {swatches.map(([name, color, token]) => (
                  <Card key={name} className="flex items-center gap-3 p-3 sm:p-4">
                    <span aria-hidden="true" className={`size-10 shrink-0 rounded-lg border border-border ${color}`} />
                    <span className="min-w-0"><span className="block truncate text-sm font-medium">{name}</span><span className="block truncate font-mono text-[10px] text-muted-foreground">{token}</span></span>
                  </Card>
                ))}
              </div>
              <div className="grid gap-3 sm:grid-cols-3">
                <div role="status" className="rounded-xl bg-success-surface p-4 text-sm text-success">Enregistré avec succès</div>
                <div role="alert" className="rounded-xl bg-error-surface p-4 text-sm text-error">Une erreur est survenue</div>
                <div className="rounded-xl bg-warning-surface p-4 text-sm text-warning">Vérification requise</div>
              </div>
            </section>
            <Separator />

            <section aria-label="Typographie" className="space-y-5">
              <SectionHeading eyebrow="Fondations" title="Typographie" description="Geist Sans porte les contenus éditoriaux ; Geist Mono met en valeur les détails techniques." />
              <Card className="space-y-5">
                <div><p className="mb-2 font-mono text-xs text-muted-foreground">Display · responsive</p><p className="text-balance text-4xl font-semibold tracking-tight sm:text-5xl">Construire avec intention.</p></div>
                <div><p className="mb-2 font-mono text-xs text-muted-foreground">Texte courant · 16 / 28</p><p className="max-w-2xl text-base leading-7 text-muted-foreground">Je transforme des problèmes complexes en produits accessibles, rapides et agréables à utiliser, de la première idée au déploiement.</p></div>
                <p className="break-all font-mono text-sm text-primary">const stack = [&quot;TypeScript&quot;, &quot;Next.js&quot;, &quot;PostgreSQL&quot;];</p>
              </Card>
            </section>
            <Separator />

            <section aria-label="Actions et états" className="space-y-5">
              <SectionHeading eyebrow="Composants" title="Actions et états" description="Variants, focus clavier et états désactivés avec éléments HTML natifs." />
              <Card className="space-y-6">
                <div className="flex flex-wrap items-center gap-3"><Button>Primary <ArrowUpRight size={16} aria-hidden="true" /></Button><Button variant="secondary">Secondary</Button><Button variant="outline">Outline</Button><Button variant="ghost">Ghost</Button><Button disabled>Disabled</Button></div>
                <Separator />
                <div className="flex flex-wrap items-center gap-3"><Badge>TypeScript</Badge><Badge variant="primary">Full Stack</Badge><Badge variant="success">Disponible</Badge><Badge variant="warning">En cours</Badge><Badge variant="error">Erreur</Badge><Badge variant="outline">Open source</Badge></div>
                <Separator />
                <div className="flex flex-wrap items-center gap-3"><IconButton label="Envoyer un email"><Mail size={18} aria-hidden="true" /></IconButton><IconButton label="Télécharger le CV" variant="ghost"><Download size={18} aria-hidden="true" /></IconButton><span className="text-sm text-muted-foreground">Les boutons icônes ont un nom accessible explicite.</span></div>
              </Card>
            </section>

            <section aria-label="Cartes Bento" className="space-y-5">
              <SectionHeading eyebrow="Composants" title="Bento Grid" description="Une grille responsive pour présenter compétences, projets et informations clés." />
              <div className="grid auto-rows-fr grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                <Card variant="bento" className="flex flex-col justify-between sm:col-span-2 lg:row-span-2"><Code2 className="text-primary" aria-hidden="true" /><div><p className="font-mono text-xs text-muted-foreground">01 / Développement</p><h3 className="mt-2 text-xl font-semibold">Des produits du front au back.</h3><p className="mt-2 max-w-md text-sm leading-6 text-muted-foreground">Architecture robuste, expérience soignée et performance mesurée à chaque étape.</p></div></Card>
                <Card variant="bento"><p className="text-3xl font-semibold tracking-tight">5+ <span className="text-base font-normal text-muted-foreground">ans</span></p><p className="mt-2 text-sm text-muted-foreground">Expérience produit</p></Card>
                <Card variant="bento"><Terminal className="mb-5 text-primary" aria-hidden="true" /><p className="font-mono text-sm">TypeScript · React</p></Card>
                <Card variant="bento" className="flex items-center justify-between"><div><p className="font-semibold">Projet récent</p><p className="mt-1 text-sm text-muted-foreground">Plateforme SaaS</p></div><ArrowUpRight className="text-muted-foreground" aria-hidden="true" /></Card>
                <Card variant="bento" className="flex items-center gap-3"><span className="size-2 rounded-full bg-success" aria-hidden="true" /><p className="text-sm">Disponible pour missions</p></Card>
              </div>
            </section>

            <section aria-label="Animations" className="space-y-5">
              <SectionHeading eyebrow="Motion" title="Animations discrètes" description="Apparitions douces, progressives et réduites selon les préférences système." />
              <Stagger className="grid gap-3 sm:grid-cols-3">{["Fade in", "Fade up", "Stagger"].map((label, index) => <StaggerItem key={label}><Card variant="bento" className="flex min-h-32 flex-col justify-between"><span className="font-mono text-xs text-muted-foreground">0{index + 1} / Motion</span><span className="font-medium">{label}</span></Card></StaggerItem>)}</Stagger>
              <div className="grid gap-3 sm:grid-cols-2"><FadeIn><Card variant="bento">Fade in · réutilisable</Card></FadeIn><FadeUp><Card variant="bento">Fade up · réutilisable</Card></FadeUp></div>
            </section>

            <footer className="pb-4 pt-2 text-center font-mono text-xs text-muted-foreground">Design system temporaire · <span className="text-primary">à retirer avant le déploiement</span></footer>
          </FadeUp>
        </Container>
      </main>
    </MotionProvider>
  );
}
