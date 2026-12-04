import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export type SeparatorProps = HTMLAttributes<HTMLDivElement> & {
  orientation?: "horizontal" | "vertical";
  decorative?: boolean;
};

export function Separator({ orientation = "horizontal", decorative = true, className, ...props }: SeparatorProps) {
  const isHorizontal = orientation === "horizontal";
  return (
    <div
      role={decorative ? "presentation" : "separator"}
      aria-orientation={decorative ? undefined : orientation}
      className={cn("shrink-0 bg-border", isHorizontal ? "h-px w-full" : "h-full w-px self-stretch", className)}
      {...props}
    />
  );
}
