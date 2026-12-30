import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface TooltipProps {
  content: string;
  children: ReactNode;
  className?: string;
}

/**
 * Lightweight accessible CSS tooltip revealed on hover and keyboard focus-within.
 */
export function Tooltip({ content, children, className }: TooltipProps) {
  return (
    <span className={cn("group/tooltip relative inline-flex", className)}>
      {children}
      <span
        role="tooltip"
        className="border-border bg-surface-elevated text-foreground pointer-events-none absolute -top-9 left-1/2 z-50 -translate-x-1/2 rounded-md border px-2.5 py-1 font-mono text-[11px] whitespace-nowrap opacity-0 shadow-md transition-opacity duration-150 group-focus-within/tooltip:opacity-100 group-hover/tooltip:opacity-100"
      >
        {content}
      </span>
    </span>
  );
}
