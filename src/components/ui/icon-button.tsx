import { forwardRef } from "react";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

export type IconButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "aria-label"> & {
  label: string;
  children: ReactNode;
  variant?: "default" | "ghost";
};

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  { label, children, variant = "default", className, type = "button", ...props },
  ref,
) {
  return (
    <button
      ref={ref}
      aria-label={label}
      type={type}
      className={cn(
        "inline-flex size-11 items-center justify-center rounded-lg border transition-colors",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        "disabled:pointer-events-none disabled:opacity-50",
        variant === "ghost" ? "border-transparent hover:bg-surface-muted" : "border-border bg-surface hover:bg-surface-muted",
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
});
