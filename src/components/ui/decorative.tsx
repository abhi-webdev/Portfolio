import type { SVGProps } from "react";
import { cn } from "@/lib/utils";

/**
 * Hand-drawn 4-point star accent inspired by editorial creative portfolios.
 */
export function DecorativeStar({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="currentColor"
      aria-hidden="true"
      className={cn("text-primary", className)}
      {...props}
    >
      <path d="M16 1C17.2 10.2 21.8 14.8 31 16C21.8 17.2 17.2 21.8 16 31C14.8 21.8 10.2 17.2 1 16C10.2 14.8 14.8 10.2 16 1Z" />
    </svg>
  );
}

/**
 * Organic golden-orange backdrop shape for portrait compositions.
 */
export function DecorativeShape({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 360 360"
      fill="none"
      aria-hidden="true"
      className={cn("text-primary", className)}
      {...props}
    >
      <path
        d="M58 98C98 34 198 16 266 56C334 96 352 192 316 262C280 332 184 352 108 324C32 296 18 162 58 98Z"
        fill="currentColor"
      />
    </svg>
  );
}

/**
 * Hand-drawn curved arrow pointer for editorial callouts.
 */
export function CurvedArrow({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 80 48"
      fill="none"
      aria-hidden="true"
      className={cn("text-primary", className)}
      {...props}
    >
      <path
        d="M6 10C26 4 46 14 66 36"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeDasharray="4 4"
      />
      <path
        d="M56 36L67 37L65 26"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Rotating circular text stamp for editorial hero framing.
 */
export function CircularStamp({
  label = "GENERATIVE AI • FULL STACK • ",
  className,
}: {
  label?: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 120 120"
      aria-hidden="true"
      className={cn("animate-spin-slow text-foreground h-24 w-24", className)}
    >
      <defs>
        <path
          id="stamp-circle-path"
          d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
        />
      </defs>
      <text className="fill-current font-mono text-[9.2px] font-semibold tracking-[0.22em] uppercase">
        <textPath href="#stamp-circle-path" startOffset="0%">
          {label}
        </textPath>
      </text>
      <circle cx="60" cy="60" r="14" className="fill-primary" />
      <circle cx="60" cy="60" r="4" className="fill-surface-dark" />
    </svg>
  );
}
