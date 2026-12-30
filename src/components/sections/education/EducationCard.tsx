import { GraduationCap, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { EducationItem } from "@/types/portfolio";

interface EducationCardProps {
  education: EducationItem;
}

/**
 * Clean white academic card with orange timeline indicator and highlighted score.
 */
export function EducationCard({ education }: EducationCardProps) {
  return (
    <article
      className={cn(
        "bg-surface hover:border-primary relative flex h-full flex-col justify-between rounded-3xl border p-6 shadow-xs transition-all duration-300 hover:shadow-md sm:p-7",
        education.isPrimary ? "border-primary/60" : "border-border"
      )}
    >
      <div>
        <div className="mb-4 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span aria-hidden="true" className="bg-primary h-2.5 w-2.5 rounded-full" />
            <span className="text-primary-text dark:text-primary font-mono text-xs font-semibold">
              {education.duration}
            </span>
          </div>

          <div className="bg-primary/15 text-primary-text dark:text-primary flex h-9 w-9 items-center justify-center rounded-full">
            <GraduationCap className="h-4 w-4" aria-hidden="true" />
          </div>
        </div>

        {education.isPrimary && (
          <Badge variant="orange" className="mb-3">
            Primary Qualification
          </Badge>
        )}

        <h3 className="font-heading text-foreground text-lg leading-snug font-bold sm:text-xl">
          {education.degree}
        </h3>

        <p className="text-foreground-secondary mt-2 font-medium">
          {education.institution}
        </p>

        <div className="text-muted mt-2 flex flex-wrap items-center gap-2 font-mono text-xs">
          <span className="inline-flex items-center gap-1">
            <MapPin
              className="text-primary-text dark:text-primary h-3.5 w-3.5"
              aria-hidden="true"
            />
            {education.location}
          </span>
          {education.board && <span>· {education.board}</span>}
        </div>
      </div>

      <div className="border-border mt-6 flex items-center justify-between border-t pt-4">
        <span className="text-muted font-mono text-xs uppercase">
          {education.scoreLabel}
        </span>
        <span className="bg-surface-dark font-heading text-primary rounded-full px-3.5 py-1 text-sm font-bold">
          {education.scoreValue}
        </span>
      </div>
    </article>
  );
}
