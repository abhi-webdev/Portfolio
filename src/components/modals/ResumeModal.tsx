"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Download, ExternalLink, FileText, Mail, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button, ButtonLink } from "@/components/ui/button";
import { profileData } from "@/data/profile";

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
  hasResumeFile: boolean;
  resumeUrl: string;
}

/**
 * Accessible resume preview modal supporting actual PDF embedding,
 * mobile browser fallback, download, new-tab open, Escape close, and focus trapping.
 */
export function ResumeModal({
  open,
  onClose,
  hasResumeFile,
  resumeUrl,
}: ResumeModalProps) {
  const prefersReducedMotion = useReducedMotion();
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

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
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/75 p-3 backdrop-blur-xs sm:p-5"
        >
          <motion.div
            ref={dialogRef}
            initial={
              prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96, y: 12 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={
              prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 12 }
            }
            transition={{ duration: 0.22, ease: "easeOut" }}
            onClick={(event) => event.stopPropagation()}
            className="border-border bg-background relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border shadow-2xl"
          >
            {/* Header */}
            <div className="border-border bg-surface flex items-center justify-between gap-4 border-b px-5 py-4 sm:px-7">
              <div className="min-w-0">
                <p className="text-primary-text dark:text-primary font-mono text-xs font-semibold">
                  {profileData.primaryTitle}
                </p>
                <h3
                  id="resume-modal-title"
                  className="font-heading text-foreground truncate text-lg font-extrabold sm:text-xl"
                >
                  {profileData.name} — Resume
                </h3>
              </div>

              <button
                type="button"
                autoFocus
                onClick={onClose}
                aria-label="Close resume preview"
                className="border-border bg-surface-elevated text-foreground hover:border-primary hover:bg-primary hover:text-primary-foreground inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-colors"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-5 sm:p-7">
              {hasResumeFile ? (
                <>
                  {/* Desktop / Tablet Embedded PDF */}
                  <iframe
                    src={resumeUrl}
                    title={`${profileData.name} Resume PDF`}
                    className="border-border hidden h-[62vh] w-full rounded-2xl border bg-white md:block"
                  />

                  {/* Mobile PDF Fallback Card */}
                  <div className="border-border bg-surface rounded-2xl border p-6 text-center md:hidden">
                    <div className="bg-primary/15 text-primary-text dark:text-primary mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl">
                      <FileText className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <h4 className="font-heading text-foreground text-lg font-bold">
                      PDF Ready to View
                    </h4>
                    <p className="text-foreground-secondary mt-2 text-sm">
                      Mobile browsers open PDF files best in a dedicated tab or downloaded
                      directly.
                    </p>
                  </div>
                </>
              ) : (
                <div className="border-border bg-surface rounded-3xl border p-6 sm:p-8">
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                    <div className="bg-primary/15 text-primary-text dark:text-primary flex h-12 w-12 items-center justify-center rounded-2xl">
                      <FileText className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <Badge variant="orange">Resume PDF Pending Upload</Badge>
                  </div>

                  <h4 className="font-heading text-foreground text-xl font-bold">
                    {profileData.name} — {profileData.primaryTitle}
                  </h4>
                  <p className="text-foreground-secondary mt-2 text-sm leading-relaxed">
                    {profileData.aboutSummary}
                  </p>

                  <div className="mt-5 grid gap-3 sm:grid-cols-3">
                    <div className="border-border bg-surface-elevated rounded-2xl border p-4">
                      <p className="text-muted font-mono text-[11px] uppercase">
                        Education
                      </p>
                      <p className="font-heading text-foreground mt-1 text-sm font-bold">
                        B.Tech CSE (2023–2027)
                      </p>
                      <p className="text-primary-text dark:text-primary mt-0.5 font-mono text-xs">
                        CGPA: 8.20
                      </p>
                    </div>
                    <div className="border-border bg-surface-elevated rounded-2xl border p-4">
                      <p className="text-muted font-mono text-[11px] uppercase">
                        Featured AI Work
                      </p>
                      <p className="font-heading text-foreground mt-1 text-sm font-bold">
                        SourceMind AI &amp; IndxAI
                      </p>
                      <p className="text-muted mt-0.5 font-mono text-xs">
                        RAG &amp; Agentic Workflows
                      </p>
                    </div>
                    <div className="border-border bg-surface-elevated rounded-2xl border p-4">
                      <p className="text-muted font-mono text-[11px] uppercase">
                        Credentials
                      </p>
                      <p className="font-heading text-foreground mt-1 text-sm font-bold">
                        Azure AZ-900 &amp; Udemy
                      </p>
                      <p className="text-muted mt-0.5 font-mono text-xs">
                        100 Hours Web Dev
                      </p>
                    </div>
                  </div>

                  <p className="border-border bg-surface-elevated text-muted mt-5 rounded-2xl border p-3.5 font-mono text-xs">
                    Expected PDF path:{" "}
                    <code>public/resume/Abhimanyu-Kumar-Resume.pdf</code>. Once placed
                    there, this modal automatically renders and downloads the actual PDF.
                  </p>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="border-border bg-surface flex flex-wrap items-center justify-between gap-3 border-t px-5 py-4 sm:px-7">
              <div className="flex flex-wrap gap-2.5">
                {hasResumeFile ? (
                  <>
                    <a
                      href={resumeUrl}
                      download="Abhimanyu-Kumar-Resume.pdf"
                      className="bg-primary text-primary-foreground hover:bg-primary-hover inline-flex h-10 items-center gap-2 rounded-full px-5 text-xs font-bold transition-colors"
                    >
                      <Download className="h-3.5 w-3.5" aria-hidden="true" />
                      Download Resume
                    </a>
                    <ButtonLink href={resumeUrl} external variant="dark" size="sm">
                      Open in New Tab
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </ButtonLink>
                  </>
                ) : (
                  <ButtonLink
                    href={`mailto:${profileData.email}?subject=Resume%20Request`}
                    variant="primary"
                    size="sm"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    Request Resume via Email
                  </ButtonLink>
                )}
              </div>

              <Button variant="outline" size="sm" onClick={onClose}>
                Close
              </Button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
