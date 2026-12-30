"use client";

import { useState, type FormEvent } from "react";
import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react";
import { Button, CircularArrowButton } from "@/components/ui/button";
import { profileData } from "@/data/profile";
import {
  INQUIRY_TYPES,
  type ContactFieldErrors,
  type ContactFormPayload,
  type InquiryType,
  validateContactPayload,
} from "@/lib/contact-validation";
import { cn } from "@/lib/utils";

const INITIAL_FORM: ContactFormPayload = {
  fullName: "",
  email: "",
  inquiryType: "Internship Opportunity",
  subject: "",
  message: "",
  website: "",
};

/**
 * Accessible portfolio inquiry form with client + server validation, honeypot,
 * loading state, confirmed-only success state, and preserved-input error fallback.
 */
export function ContactForm() {
  const [form, setForm] = useState<ContactFormPayload>(INITIAL_FORM);
  const [fieldErrors, setFieldErrors] = useState<ContactFieldErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">(
    "idle"
  );
  const [feedbackMessage, setFeedbackMessage] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("idle");
    setFeedbackMessage("");

    const clientCheck = validateContactPayload(form);
    if (!clientCheck.valid) {
      setFieldErrors(clientCheck.errors);
      setStatus("error");
      setFeedbackMessage("Please review the highlighted fields below.");
      return;
    }

    setFieldErrors({});
    setStatus("submitting");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = (await response.json()) as {
        ok: boolean;
        message?: string;
        error?: string;
        fieldErrors?: ContactFieldErrors;
      };

      if (!response.ok || !data.ok) {
        if (data.fieldErrors) {
          setFieldErrors(data.fieldErrors);
        }
        setStatus("error");
        setFeedbackMessage(
          data.error ??
            "Could not deliver your message right now. Please email directly instead."
        );
        return;
      }

      setStatus("success");
      setFeedbackMessage(
        data.message ??
          "Thank you for reaching out! Your message has been submitted successfully."
      );
      setForm(INITIAL_FORM);
    } catch {
      setStatus("error");
      setFeedbackMessage(
        "Network error while submitting. Your message has been preserved — please try again or email directly."
      );
    }
  };

  const inputBase =
    "w-full rounded-2xl border border-border bg-background-secondary/50 px-4 py-3 text-sm text-foreground placeholder:text-muted transition-colors focus:border-surface-dark focus:bg-surface focus:outline-2 focus:outline-offset-0 focus:outline-primary";

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="border-surface-dark/10 bg-surface text-foreground rounded-3xl border p-6 shadow-xl sm:p-8"
    >
      {/* Hidden Honeypot */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(e) => setForm((prev) => ({ ...prev, website: e.target.value }))}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-fullName"
            className="font-heading text-foreground mb-1.5 block text-xs font-bold tracking-wide uppercase"
          >
            Full Name
          </label>
          <input
            id="contact-fullName"
            name="fullName"
            type="text"
            required
            placeholder="Your full name"
            value={form.fullName}
            aria-invalid={Boolean(fieldErrors.fullName)}
            aria-describedby={fieldErrors.fullName ? "error-fullName" : undefined}
            onChange={(e) => setForm((prev) => ({ ...prev, fullName: e.target.value }))}
            className={cn(inputBase, fieldErrors.fullName && "border-red-600")}
          />
          {fieldErrors.fullName && (
            <p id="error-fullName" className="mt-1 text-xs text-red-700">
              {fieldErrors.fullName}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="font-heading text-foreground mb-1.5 block text-xs font-bold tracking-wide uppercase"
          >
            Email Address
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            placeholder="you@company.com"
            value={form.email}
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={fieldErrors.email ? "error-email" : undefined}
            onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
            className={cn(inputBase, fieldErrors.email && "border-red-600")}
          />
          {fieldErrors.email && (
            <p id="error-email" className="mt-1 text-xs text-red-700">
              {fieldErrors.email}
            </p>
          )}
        </div>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-inquiryType"
            className="font-heading text-foreground mb-1.5 block text-xs font-bold tracking-wide uppercase"
          >
            Inquiry Type
          </label>
          <select
            id="contact-inquiryType"
            name="inquiryType"
            value={form.inquiryType}
            aria-invalid={Boolean(fieldErrors.inquiryType)}
            onChange={(e) =>
              setForm((prev) => ({
                ...prev,
                inquiryType: e.target.value as InquiryType,
              }))
            }
            className={inputBase}
          >
            {INQUIRY_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="contact-subject"
            className="font-heading text-foreground mb-1.5 block text-xs font-bold tracking-wide uppercase"
          >
            Subject
          </label>
          <input
            id="contact-subject"
            name="subject"
            type="text"
            required
            placeholder="Role, project, or collaboration"
            value={form.subject}
            aria-invalid={Boolean(fieldErrors.subject)}
            aria-describedby={fieldErrors.subject ? "error-subject" : undefined}
            onChange={(e) => setForm((prev) => ({ ...prev, subject: e.target.value }))}
            className={cn(inputBase, fieldErrors.subject && "border-red-600")}
          />
          {fieldErrors.subject && (
            <p id="error-subject" className="mt-1 text-xs text-red-700">
              {fieldErrors.subject}
            </p>
          )}
        </div>
      </div>

      <div className="mt-4">
        <label
          htmlFor="contact-message"
          className="font-heading text-foreground mb-1.5 block text-xs font-bold tracking-wide uppercase"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          required
          placeholder="Tell me about the opportunity, project scope, or timeline..."
          value={form.message}
          aria-invalid={Boolean(fieldErrors.message)}
          aria-describedby={fieldErrors.message ? "error-message" : undefined}
          onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
          className={cn(inputBase, "resize-y", fieldErrors.message && "border-red-600")}
        />
        {fieldErrors.message && (
          <p id="error-message" className="mt-1 text-xs text-red-700">
            {fieldErrors.message}
          </p>
        )}
      </div>

      {/* Screen-Reader Friendly Status Feedback */}
      {status === "success" && (
        <div
          role="status"
          aria-live="polite"
          className="mt-4 flex items-start gap-2.5 rounded-2xl border border-emerald-600/30 bg-emerald-50 p-4 text-sm text-emerald-900"
        >
          <CheckCircle2
            className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700"
            aria-hidden="true"
          />
          <span>{feedbackMessage}</span>
        </div>
      )}

      {status === "error" && (
        <div
          role="alert"
          aria-live="assertive"
          className="mt-4 space-y-2 rounded-2xl border border-red-600/30 bg-red-50 p-4 text-sm text-red-900"
        >
          <div className="flex items-start gap-2.5">
            <AlertCircle
              className="mt-0.5 h-4 w-4 shrink-0 text-red-700"
              aria-hidden="true"
            />
            <span>{feedbackMessage}</span>
          </div>
          <p className="pl-6 font-mono text-xs">
            Direct email:{" "}
            <a
              href={`mailto:${profileData.email}?subject=${encodeURIComponent(form.subject || "Portfolio Inquiry")}`}
              className="font-semibold underline"
            >
              {profileData.email}
            </a>
          </p>
        </div>
      )}

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <Button
          type="submit"
          variant="dark"
          size="lg"
          disabled={status === "submitting"}
          className="group w-full pr-2.5 pl-6 sm:w-auto"
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Sending Message</span>
            </>
          ) : (
            <>
              <span>Send Message</span>
              <CircularArrowButton variant="orange" />
            </>
          )}
        </Button>

        <span className="text-muted font-mono text-[11px]">
          Protected by validation &amp; rate limiting
        </span>
      </div>
    </form>
  );
}
