import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "dark" | "secondary" | "outline" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-primary text-primary-foreground shadow-sm hover:bg-primary-hover active:scale-[0.98]",
  dark: "bg-surface-dark text-[#F1F2E7] hover:bg-surface-dark-elevated active:scale-[0.98]",
  secondary:
    "bg-surface text-foreground border border-border hover:border-primary hover:bg-surface-elevated active:scale-[0.98]",
  outline:
    "border border-foreground/20 bg-transparent text-foreground hover:border-primary hover:bg-primary/10 active:scale-[0.98]",
  ghost:
    "bg-transparent text-foreground-secondary hover:bg-surface-elevated hover:text-foreground active:scale-[0.98]",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "h-9 px-4 text-xs rounded-full gap-1.5",
  md: "h-11 px-5 text-sm rounded-full gap-2",
  lg: "h-12 px-6 text-sm sm:text-base rounded-full gap-2.5",
};

export function buttonVariants({
  variant = "primary",
  size = "md",
  className,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
} = {}) {
  return cn(
    "inline-flex items-center justify-center font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50",
    variantStyles[variant],
    sizeStyles[size],
    className
  );
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

/**
 * Pill-shaped accessible button with warm cream/orange/black tokens.
 */
export function Button({
  variant = "primary",
  size = "md",
  className,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonVariants({ variant, size, className })}
      {...props}
    />
  );
}

interface ButtonLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  external?: boolean;
}

/**
 * Link styled as a pill Button supporting internal routes, hash anchors, and external links.
 */
export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  external = false,
  className,
  ...props
}: ButtonLinkProps) {
  const classes = buttonVariants({ variant, size, className });

  if (external) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className={classes} {...props}>
        {children}
      </a>
    );
  }

  if (href.startsWith("#")) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} {...props}>
      {children}
    </Link>
  );
}

/**
 * Circular arrow icon wrapper used inside pill CTAs and editorial cards.
 */
export function CircularArrowButton({
  className,
  variant = "dark",
}: {
  className?: string;
  variant?: "dark" | "orange";
}) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex h-7 w-7 items-center justify-center rounded-full transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5",
        variant === "dark"
          ? "bg-surface-dark text-[#F1F2E7]"
          : "bg-primary text-primary-foreground",
        className
      )}
    >
      <ArrowUpRight className="h-3.5 w-3.5" />
    </span>
  );
}
