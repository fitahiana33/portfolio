import { ArrowDown, CreditCard, Database, LayoutDashboard, Mail, Server, Smartphone } from "lucide-react";
import type { Locale } from "@/config/i18n";
import type { Project } from "@/types/project";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

const clientIcons = {
  frontoffice: LayoutDashboard,
  backoffice: Server,
  mobile: Smartphone,
} as const;

const serviceIcons = {
  database: Database,
  payment: CreditCard,
  smtp: Mail,
} as const;

export function ProjectArchitecture({
  project,
  locale,
  labels,
}: {
  project: Project;
  locale: Locale;
  labels: { description: string; clients: string; backend: string; businessRules: string; services: string };
}) {
  return (
    <figure aria-label={labels.description} className="rounded-2xl border border-border bg-surface-muted/60 p-4 sm:p-6 lg:p-8">
      <figcaption className="mx-auto mb-7 max-w-3xl text-center text-sm leading-6 text-muted-foreground sm:mb-9">{labels.description}</figcaption>

      <div className="mx-auto max-w-5xl">
        <h3 className="mb-3 text-center font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground">{labels.clients}</h3>
        <div className="grid gap-3 sm:grid-cols-3">
          {project.architecture.clients.map((client) => {
            const Icon = clientIcons[client.id];
            return (
              <Card key={client.id} className="flex items-center gap-3 p-4 sm:flex-col sm:items-start sm:p-5">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-border bg-background text-primary">
                  <Icon size={19} aria-hidden="true" />
                </span>
                <span>
                  <span className="block font-semibold">{client.title[locale]}</span>
                  <span className="mt-1 block font-mono text-xs text-muted-foreground">{client.technology}</span>
                </span>
              </Card>
            );
          })}
        </div>

        <div aria-hidden="true" className="flex justify-center py-3 text-primary sm:py-4"><ArrowDown size={22} /></div>

        <Card className="mx-auto max-w-2xl border-primary/30 bg-surface p-5 text-center shadow-md shadow-primary/[0.05] sm:p-7">
          <div className="mx-auto flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary"><Server size={21} aria-hidden="true" /></div>
          <h3 className="mt-3 text-lg font-semibold">{project.architecture.backendTitle[locale]}</h3>
          <p className="mt-1 font-mono text-sm text-primary">FastAPI · Python · REST</p>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-muted-foreground">{project.architecture.backendDescription[locale]}</p>
          <Badge variant="primary" className="mt-4">{labels.businessRules}</Badge>
        </Card>

        <div aria-hidden="true" className="flex justify-center py-3 text-primary sm:py-4"><ArrowDown size={22} /></div>

        <h3 className="mb-3 text-center font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground">{labels.services}</h3>
        <div className="grid gap-3 sm:grid-cols-3">
          {project.architecture.services.map((service) => {
            const Icon = serviceIcons[service.id];
            return (
              <Card key={service.id} className="flex items-center gap-3 p-4 sm:flex-col sm:items-start sm:p-5">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-border bg-background text-primary">
                  <Icon size={19} aria-hidden="true" />
                </span>
                <span>
                  <span className="block font-semibold">{service.title[locale]}</span>
                  <span className="mt-1 block text-sm text-muted-foreground">{service.technology}</span>
                </span>
              </Card>
            );
          })}
        </div>
      </div>
    </figure>
  );
}
