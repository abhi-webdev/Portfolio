import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  children: ReactNode;
  variant?: "default" | "orange" | "dark" | "outline";
}

const badgeVariants: Record<NonNullable<BadgeProps["variant"]>, string> = {
  default: "border-border bg-surface text-foreground",
  orange: "border-primary bg-primary text-primary-foreground",
  dark: "border-surface-dark bg-surface-dark text-[#F1F2E7]",
  outline: "border-foreground/20 bg-transparent text-foreground-secondary",
};

export function Badge({
  children,
  variant = "default",
  className,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-xs font-medium",
        badgeVariants[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}

interface TechnologyBadgeProps extends HTMLAttributes<HTMLSpanElement> {
  name: string;
  icon?: ReactNode;
  tone?: "light" | "dark";
}

export function TechnologyBadge({
  name,
  icon,
  tone = "light",
  className,
  ...props
}: TechnologyBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-xs font-medium transition-colors",
        tone === "dark"
          ? "hover:border-primary border-white/15 bg-white/8 text-[#F1F2E7]"
          : "border-border bg-surface text-foreground hover:border-primary",
        className
      )}
      {...props}
    >
      {icon}
      <span>{name}</span>
    </span>
  );
}

export { TechnologyBadge as TechBadge };

interface StatusIndicatorProps {
  label: string;
  className?: string;
}

export function StatusIndicator({ label, className }: StatusIndicatorProps) {
  return (
    <div
      className={cn(
        "border-border bg-surface text-foreground inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-xs font-medium shadow-xs",
        className
      )}
    >
      <span className="relative flex h-2 w-2" aria-hidden="true">
        <span className="bg-primary absolute inline-flex h-full w-full animate-ping rounded-full opacity-75" />
        <span className="bg-primary relative inline-flex h-2 w-2 rounded-full" />
      </span>
      <span>{label}</span>
    </div>
  );
}
