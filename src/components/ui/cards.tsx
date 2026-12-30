"use client";

import { useState, type HTMLAttributes, type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface CardBaseProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

export function GlassCard({ children, className, ...props }: CardBaseProps) {
  return (
    <div
      className={cn(
        "border-border bg-surface/95 rounded-3xl border shadow-sm transition-colors duration-300",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function SpotlightCard({ children, className, ...props }: CardBaseProps) {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    setPosition({ x: event.clientX - rect.left, y: event.clientY - rect.top });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setOpacity(1)}
      onMouseLeave={() => setOpacity(0)}
      className={cn(
        "border-border bg-surface hover:border-primary relative overflow-hidden rounded-3xl border transition-colors duration-300",
        className
      )}
      {...props}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px hidden transition-opacity duration-300 lg:block"
        style={{
          opacity,
          background: `radial-gradient(380px circle at ${position.x}px ${position.y}px, rgba(255, 170, 0, 0.14), transparent 45%)`,
        }}
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}

export function BentoCard({ children, className, ...props }: CardBaseProps) {
  return (
    <div
      className={cn(
        "border-border bg-surface hover:border-primary/80 rounded-3xl border p-6 shadow-xs transition-all duration-300 hover:shadow-md",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function GradientBorder({ children, className, ...props }: CardBaseProps) {
  return (
    <div
      className={cn(
        "from-primary/65 via-border to-primary/40 rounded-3xl bg-gradient-to-br p-px",
        className
      )}
      {...props}
    >
      <div className="bg-surface h-full w-full rounded-[23px]">{children}</div>
    </div>
  );
}
