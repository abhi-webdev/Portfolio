import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionProps extends HTMLAttributes<HTMLElement> {
  children: ReactNode;
  spacing?: "compact" | "default" | "spacious";
}

const spacingClasses: Record<NonNullable<SectionProps["spacing"]>, string> = {
  compact: "py-10 sm:py-14",
  default: "py-14 sm:py-20",
  spacious: "py-20 sm:py-28",
};

/**
 * Semantic section wrapper providing consistent vertical spacing across pages.
 */
export function Section({
  children,
  className,
  spacing = "default",
  ...props
}: SectionProps) {
  return (
    <section className={cn(spacingClasses[spacing], className)} {...props}>
      {children}
    </section>
  );
}
