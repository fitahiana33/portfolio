import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

export type SectionHeadingProps = HTMLAttributes<HTMLDivElement> & {
  eyebrow?: string;
  title: string;
  description?: string;
  action?: ReactNode;
  align?: "left" | "center";
};

export function SectionHeading({ eyebrow, title, description, action, align = "left", className, ...props }: SectionHeadingProps) {
  return (
    <div className={cn("flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between", align === "center" && "sm:flex-col sm:items-center sm:text-center", className)} {...props}>
      <div className="max-w-2xl">
        {eyebrow && <p className="mb-3 inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-primary"><span className="h-px w-6 bg-primary" aria-hidden="true" />{eyebrow}</p>}
        <h2 className="max-w-3xl text-balance text-3xl font-semibold leading-[1.08] tracking-[-0.045em] sm:text-4xl lg:text-[2.75rem]">{title}</h2>
        {description && <p className="mt-4 max-w-2xl text-pretty text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">{description}</p>}
      </div>
      {action}
    </div>
  );
}
