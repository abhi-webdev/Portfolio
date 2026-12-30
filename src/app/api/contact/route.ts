import { NextRequest, NextResponse } from "next/server";
import {
  type ContactFormPayload,
  validateContactPayload,
} from "@/lib/contact-validation";
import { buildContactNotificationEmail } from "@/lib/email-template";
import { checkRateLimit } from "@/lib/rate-limit";

function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip") ?? "unknown";
}

export async function POST(request: NextRequest) {
  let body: Partial<ContactFormPayload>;

  try {
    body = (await request.json()) as Partial<ContactFormPayload>;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  // Honeypot check
  if (body.website && String(body.website).trim().length > 0) {
    return NextResponse.json(
      { ok: false, error: "Unable to process submission." },
      { status: 400 }
    );
  }

  // Rate limiting
  const clientIp = getClientIp(request);
  const rate = checkRateLimit(clientIp);
  if (!rate.allowed) {
    return NextResponse.json(
      {
        ok: false,
        error: "Too many messages sent recently. Please try again shortly.",
      },
      {
        status: 429,
        headers: { "Retry-After": String(rate.retryAfterSeconds) },
      }
    );
  }

  // Server-side validation
  const validation = validateContactPayload(body);
  if (!validation.valid || !validation.sanitized) {
    return NextResponse.json(
      {
        ok: false,
        error: "Please correct the highlighted fields and try again.",
        fieldErrors: validation.errors,
      },
      { status: 400 }
    );
  }

  // Server-side email provider check (Resend)
  const resendApiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL ?? "abhimanyuakpakj1430@gmail.com";
  const fromEmail = process.env.CONTACT_FROM_EMAIL;

  if (!resendApiKey || !fromEmail) {
    return NextResponse.json(
      {
        ok: false,
        code: "EMAIL_NOT_CONFIGURED",
        error:
          "Email delivery is not configured on this server yet. Please reach out directly via email.",
      },
      { status: 503 }
    );
  }

  const submittedAt = new Date().toLocaleString("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Kolkata",
  });

  const emailContent = buildContactNotificationEmail({
    ...validation.sanitized,
    submittedAt: `${submittedAt} IST`,
  });

  try {
    const resendResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: validation.sanitized.email,
        subject: emailContent.subject,
        html: emailContent.html,
        text: emailContent.text,
      }),
    });

    if (!resendResponse.ok) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "The email service could not accept the message right now. Please try emailing directly.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      message:
        "Thank you for reaching out! Your message has been submitted successfully.",
    });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error: "Network error while sending message. Please try emailing directly.",
      },
      { status: 502 }
    );
  }
}
