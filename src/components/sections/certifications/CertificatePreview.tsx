"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  Calendar,
  Clock,
  Download,
  ExternalLink,
  Maximize2,
  Minimize2,
  ShieldCheck,
  UserCheck,
  X,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button, ButtonLink } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { CertificationItem } from "@/types/portfolio";

interface CertificatePreviewProps {
  certification: CertificationItem | null;
  onClose: () => void;
}

/**
 * Accessible certification preview modal with Escape key support, Tab focus trapping,
 * focus restoration, full-screen toggle, and responsive PDF/image viewing.
 */
export function CertificatePreview({ certification, onClose }: CertificatePreviewProps) {
  const prefersReducedMotion = useReducedMotion();
  const [fullScreen, setFullScreen] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!certification) return;

    const previousActive = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }

      if (event.key === "Tab" && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      previousActive?.focus?.();
    };
  }, [certification, onClose]);

  return (
    <AnimatePresence>
      {certification && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="certificate-preview-title"
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
        >
          <motion.div
            ref={dialogRef}
            initial={
              prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96, y: 10 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={
              prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 10 }
            }
            transition={{ duration: 0.22, ease: "easeOut" }}
            onClick={(event) => event.stopPropagation()}
            className={cn(
              "border-border bg-surface relative flex flex-col overflow-hidden rounded-3xl border shadow-2xl transition-all",
              fullScreen ? "h-[92vh] w-[96vw]" : "max-h-[88vh] w-full max-w-3xl"
            )}
          >
            {/* Modal Header */}
            <div className="border-border flex items-center justify-between gap-3 border-b px-5 py-4">
              <div className="min-w-0">
                <p className="text-primary-text dark:text-primary font-mono text-xs font-semibold">
                  {certification.issuer} · {certification.credentialType}
                </p>
                <h3
                  id="certificate-preview-title"
                  className="font-heading text-foreground truncate text-lg font-bold"
                >
                  {certification.title}
                </h3>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setFullScreen((prev) => !prev)}
                  aria-label={fullScreen ? "Exit full screen" : "Full screen preview"}
                  className="border-border bg-surface-elevated text-foreground hover:border-primary inline-flex h-9 w-9 items-center justify-center rounded-full border transition-colors"
                >
                  {fullScreen ? (
                    <Minimize2 className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Maximize2 className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
                <button
                  type="button"
                  autoFocus
                  onClick={onClose}
                  aria-label="Close certificate preview"
                  className="border-border bg-surface-elevated text-foreground hover:border-primary inline-flex h-9 w-9 items-center justify-center rounded-full border transition-colors"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Modal Body */}
            <div className="flex-1 overflow-y-auto p-6">
              {certification.certificateAssetUrl ? (
                certification.certificateAssetType === "image" ? (
                  <div className="border-border bg-background-secondary relative aspect-[16/11] w-full overflow-hidden rounded-2xl border">
                    <Image
                      src={certification.certificateAssetUrl}
                      alt={`${certification.title} certificate`}
                      fill
                      className="object-contain"
                    />
                  </div>
                ) : (
                  <iframe
                    src={certification.certificateAssetUrl}
                    title={`${certification.title} PDF`}
                    className="border-border h-[58vh] w-full rounded-2xl border"
                  />
                )
              ) : (
                <div className="border-border bg-surface-elevated rounded-2xl border p-6 sm:p-8">
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                    <Badge variant="orange">
                      <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                      {certification.credentialType}
                    </Badge>
                    {certification.duration && (
                      <span className="text-foreground inline-flex items-center gap-1.5 font-mono text-xs">
                        <Clock
                          className="text-primary-text dark:text-primary h-3.5 w-3.5"
                          aria-hidden="true"
                        />
                        {certification.duration}
                      </span>
                    )}
                  </div>

                  <h4 className="font-heading text-foreground text-xl font-bold">
                    {certification.officialCourseTitle ?? certification.title}
                  </h4>
                  <p className="text-foreground-secondary mt-1 text-sm">
                    Issued by {certification.issuer}
                    {certification.recipient ? ` to ${certification.recipient}` : ""}
                  </p>

                  <div className="text-foreground-secondary mt-4 flex flex-wrap gap-4 font-mono text-xs">
                    {certification.completionDate && (
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar
                          className="text-primary-text dark:text-primary h-3.5 w-3.5"
                          aria-hidden="true"
                        />
                        Completed: {certification.completionDate}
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
                  </div>

                  {certification.credentialId && (
                    <p className="text-muted mt-3 font-mono text-xs">
                      Certificate ID: {certification.credentialId}
                    </p>
                  )}

                  <p className="border-border bg-surface text-muted mt-4 rounded-xl border p-3.5 font-mono text-xs">
                    PDF asset pending upload at{" "}
                    <code>public/certificates/web-dev-udemy.pdf</code>. Use Verify
                    Credential below to open the official Udemy record.
                  </p>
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

            {/* Modal Footer */}
            <div className="border-border flex flex-wrap items-center justify-between gap-3 border-t px-5 py-4">
              <div className="flex flex-wrap gap-2">
                {certification.credentialUrl && (
                  <ButtonLink
                    href={certification.credentialUrl}
                    external
                    variant="primary"
                    size="sm"
                  >
                    Verify Credential
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </ButtonLink>
                )}
                {certification.certificateAssetUrl && (
                  <a
                    href={certification.certificateAssetUrl}
                    download
                    className="border-border bg-surface-elevated text-foreground hover:border-primary inline-flex h-9 items-center gap-1.5 rounded-full border px-4 text-xs font-semibold"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    Download Certificate
                  </a>
                )}
              </div>

              <Button variant="dark" size="sm" onClick={onClose}>
                Close
              </Button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
