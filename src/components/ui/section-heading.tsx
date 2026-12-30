import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  titlePrefix?: string;
  titleHighlight?: string;
  titleSuffix?: string;
  title?: string;
  description?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
  className?: string;
  action?: ReactNode;
}

/**
 * Bold editorial section heading supporting accessible orange highlights on cream or dark sections.
 */
export function SectionHeading({
  eyebrow,
  titlePrefix,
  titleHighlight,
  titleSuffix,
  title,
  description,
  align = "left",
  tone = "light",
  className,
  action,
}: SectionHeadingProps) {
  const isDark = tone === "dark";

  return (
    <div
      className={cn(
        "flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between",
        align === "center" && "sm:flex-col sm:items-center sm:text-center",
        className
      )}
    >
      <div className={cn("max-w-2xl", align === "center" && "mx-auto")}>
        {eyebrow && (
          <p
            className={cn(
              "mb-2.5 inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-widest uppercase",
              isDark ? "text-primary" : "text-primary-text"
            )}
          >
            <span className="bg-primary inline-block h-1.5 w-1.5 rounded-full" />
            {eyebrow}
          </p>
        )}

        <h2
          className={cn(
            "font-heading text-[clamp(1.85rem,3.6vw,3rem)] leading-[1.1] font-bold tracking-tight",
            isDark ? "text-[#F1F2E7]" : "text-foreground"
          )}
        >
          {title ? (
            title
          ) : (
            <>
              {titlePrefix}{" "}
              {titleHighlight && (
                <span className={cn(isDark ? "text-primary" : "text-primary-text")}>
                  {titleHighlight}
                </span>
              )}
              {titleSuffix}
            </>
          )}
        </h2>

        {description && (
          <p
            className={cn(
              "mt-3 text-sm leading-relaxed sm:text-base",
              isDark ? "text-[#D4D1C5]" : "text-foreground-secondary"
            )}
          >
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
