import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export type CardProps = HTMLAttributes<HTMLDivElement> & {
  variant?: "default" | "bento";
};

export function Card({ className, variant = "default", ...props }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-border/80 bg-surface text-foreground",
        variant === "default" && "p-5 shadow-sm shadow-foreground/[0.03] sm:p-6",
        variant === "bento" && "min-h-40 p-5 shadow-[0_8px_30px_-22px_rgb(15_23_42_/_0.16)] transition-[border-color,box-shadow,transform] duration-300 hover:border-primary/30 sm:p-6",
        className,
      )}
      {...props}
    />
  );
}
