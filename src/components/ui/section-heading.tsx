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
    <div className={cn("flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between", align === "center" && "sm:flex-col sm:items-center sm:text-center", className)} {...props}>
      <div className="max-w-3xl">
        {eyebrow && <p className="mb-4 inline-flex items-center gap-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-primary"><span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />{eyebrow}</p>}
        <h2 className="text-balance text-3xl font-semibold leading-[1.1] tracking-[-0.045em] sm:text-4xl lg:text-5xl">{title}</h2>
        {description && <p className="mt-4 max-w-2xl text-pretty text-base leading-7 text-muted-foreground sm:leading-8">{description}</p>}
      </div>
      {action}
    </div>
  );
}
