"use client";

import { ArrowUpRight, Calendar, Clock, Eye, UserCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button, ButtonLink, CircularArrowButton } from "@/components/ui/button";
import type { CertificationItem } from "@/types/portfolio";

function IssuerLogo({ issuer }: { issuer: string }) {
  if (issuer === "Microsoft") {
    return (
      <svg viewBox="0 0 24 24" className="h-7 w-7" aria-hidden="true">
        <rect x="2" y="2" width="9" height="9" fill="#F25022" />
        <rect x="13" y="2" width="9" height="9" fill="#7FBA00" />
        <rect x="2" y="13" width="9" height="9" fill="#00A4EF" />
        <rect x="13" y="13" width="9" height="9" fill="#FFB900" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" className="h-7 w-7" aria-hidden="true">
      <path d="M12 3L6.5 6.2V8.6L12 5.4L17.5 8.6V6.2L12 3Z" fill="#A86500" />
      <path
        d="M7 9.8V14.8C7 17.7 9.2 20 12 20C14.8 20 17 17.7 17 14.8V9.8H14.5V14.7C14.5 16.3 13.4 17.5 12 17.5C10.6 17.5 9.5 16.3 9.5 14.7V9.8H7Z"
        fill="#19140E"
      />
    </svg>
  );
}

interface CertificationCardProps {
  certification: CertificationItem;
  onPreview: (certification: CertificationItem) => void;
}

/**
 * Balanced white certification card on cream background with golden orange accents.
 */
export function CertificationCard({ certification, onPreview }: CertificationCardProps) {
  const canOpenModal = Boolean(
    certification.certificateAssetUrl || certification.credentialUrl
  );

  return (
    <article className="group border-border bg-surface hover:border-primary flex h-full flex-col justify-between rounded-3xl border p-6 transition-all duration-300 hover:-translate-y-0.5 sm:p-8">
      <div>
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="border-border bg-surface-elevated flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border">
              <IssuerLogo issuer={certification.issuer} />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-primary-text dark:text-primary font-mono text-xs font-semibold">
                  {certification.issuer}
                </span>
                <span className="text-muted font-mono text-[11px]">
                  · {certification.category}
                </span>
              </div>
              <h3 className="font-heading text-foreground mt-0.5 text-xl font-bold">
                {certification.title}
              </h3>
              {certification.officialCourseTitle && (
                <p className="text-muted font-mono text-xs">
                  Course: {certification.officialCourseTitle}
                </p>
              )}
            </div>
          </div>

          {certification.code ? (
            <Badge variant="orange">{certification.code}</Badge>
          ) : certification.duration ? (
            <Badge variant="orange">
              <Clock className="h-3 w-3" aria-hidden="true" />
              {certification.duration}
            </Badge>
          ) : null}
        </div>

        <p className="text-foreground-secondary mt-4 text-sm leading-relaxed sm:text-base">
          {certification.description}
        </p>

        {/* Verified Completion Metadata */}
        {(certification.completionDate ||
          certification.instructor ||
          certification.credentialId) && (
          <div className="border-border bg-surface-elevated text-foreground-secondary mt-4 flex flex-wrap gap-x-4 gap-y-2 rounded-2xl border px-4 py-3 font-mono text-xs">
            {certification.completionDate && (
              <span className="inline-flex items-center gap-1.5">
                <Calendar
                  className="text-primary-text dark:text-primary h-3.5 w-3.5"
                  aria-hidden="true"
                />
                {certification.completionDate}
              </span>
            )}
            {certification.instructor && (
              <span className="inline-flex items-center gap-1.5">
                <UserCheck
                  className="text-primary-text dark:text-primary h-3.5 w-3.5"
                  aria-hidden="true"
                />
                Instructor: {certification.instructor}
              </span>
            )}
            {certification.credentialId && (
              <span className="text-muted truncate">
                ID: {certification.credentialId}
              </span>
            )}
          </div>
        )}

        <div className="mt-5 flex flex-wrap gap-2">
          {certification.skills.map((skill) => (
            <span
              key={skill}
              className="border-border bg-surface-elevated text-foreground rounded-full border px-3 py-1 font-mono text-xs"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      <div className="border-border mt-6 flex flex-wrap items-center gap-3 border-t pt-5">
        {canOpenModal && (
          <Button variant="dark" size="sm" onClick={() => onPreview(certification)}>
            <Eye className="h-3.5 w-3.5" aria-hidden="true" />
            View Certificate
          </Button>
        )}

        {certification.credentialUrl ? (
          <ButtonLink
            href={certification.credentialUrl}
            external
            variant="primary"
            size="sm"
            className="group/btn pr-2 pl-4"
          >
            <span>Verify Credential</span>
            <CircularArrowButton variant="dark" className="h-6 w-6" />
          </ButtonLink>
        ) : (
          <span className="text-muted inline-flex items-center gap-1.5 font-mono text-xs">
            <ArrowUpRight
              className="text-primary-text dark:text-primary h-3.5 w-3.5"
              aria-hidden="true"
            />
            Certificate file &amp; verification link pending upload
          </span>
        )}
      </div>
    </article>
  );
}
