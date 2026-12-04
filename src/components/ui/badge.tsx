import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  variant?: "default" | "primary" | "success" | "error" | "warning" | "outline";
};

const variants = {
  default: "bg-surface-muted text-foreground",
  primary: "bg-primary/10 text-primary",
  success: "bg-success-surface text-success",
  error: "bg-error-surface text-error",
  warning: "bg-warning-surface text-warning",
  outline: "border border-border text-muted-foreground",
} satisfies Record<NonNullable<BadgeProps["variant"]>, string>;

export function Badge({ className, variant = "default", ...props }: BadgeProps) {
  return <span className={cn("inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium", variants[variant], className)} {...props} />;
}
