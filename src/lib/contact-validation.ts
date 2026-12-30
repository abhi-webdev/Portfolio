export const INQUIRY_TYPES = [
  "Internship Opportunity",
  "Full-Time Job Opportunity",
  "Project Collaboration",
  "Freelance Project",
  "General Inquiry",
] as const;

export type InquiryType = (typeof INQUIRY_TYPES)[number];

export interface ContactFormPayload {
  fullName: string;
  email: string;
  inquiryType: InquiryType;
  subject: string;
  message: string;
  website?: string; // Honeypot field (must remain empty)
}

export type ContactFieldErrors = Partial<
  Record<keyof Omit<ContactFormPayload, "website">, string>
>;

export interface ContactValidationResult {
  valid: boolean;
  errors: ContactFieldErrors;
  sanitized?: Omit<ContactFormPayload, "website">;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Strips CR/LF and control characters to prevent email header injection.
 */
export function sanitizeSingleLine(value: string): string {
  return value.replace(/[\r\n\u0000-\u001F\u007F]+/g, " ").trim();
}

export function validateContactPayload(
  raw: Partial<ContactFormPayload>
): ContactValidationResult {
  const errors: ContactFieldErrors = {};

  const fullName = sanitizeSingleLine(String(raw.fullName ?? ""));
  const email = sanitizeSingleLine(String(raw.email ?? "")).toLowerCase();
  const subject = sanitizeSingleLine(String(raw.subject ?? ""));
  const message = String(raw.message ?? "")
    .replace(/\u0000/g, "")
    .trim();
  const inquiryType = String(raw.inquiryType ?? "") as InquiryType;

  if (fullName.length < 2) {
    errors.fullName = "Please enter your full name (at least 2 characters).";
  } else if (fullName.length > 100) {
    errors.fullName = "Full name must be 100 characters or fewer.";
  }

  if (!email || !EMAIL_REGEX.test(email) || email.length > 160) {
    errors.email = "Please enter a valid email address.";
  }

  if (!INQUIRY_TYPES.includes(inquiryType)) {
    errors.inquiryType = "Please select a valid inquiry type.";
  }

  if (subject.length < 3) {
    errors.subject = "Please enter a brief subject (at least 3 characters).";
  } else if (subject.length > 140) {
    errors.subject = "Subject must be 140 characters or fewer.";
  }

  if (message.length < 15) {
    errors.message = "Please include a message of at least 15 characters.";
  } else if (message.length > 3000) {
    errors.message = "Message must be 3000 characters or fewer.";
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    errors: {},
    sanitized: {
      fullName,
      email,
      inquiryType,
      subject,
      message,
    },
  };
}
