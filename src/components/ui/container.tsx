import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export type ContainerProps = HTMLAttributes<HTMLDivElement> & {
  size?: "default" | "wide" | "narrow";
};

const sizes = {
  default: "max-w-6xl",
  wide: "max-w-[1264px]",
  narrow: "max-w-3xl",
} satisfies Record<NonNullable<ContainerProps["size"]>, string>;

export function Container({ className, size = "default", ...props }: ContainerProps) {
  return <div className={cn("mx-auto w-full px-4 sm:px-6 lg:px-8", sizes[size], className)} {...props} />;
}
