import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

/**
 * Loading skeleton placeholder respecting reduced-motion preferences.
 */
export function Skeleton({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("bg-surface-elevated animate-pulse rounded-lg", className)}
      {...props}
    />
  );
}
