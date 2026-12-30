import type { InquiryType } from "@/lib/contact-validation";

interface InquiryEmailData {
  fullName: string;
  email: string;
  inquiryType: InquiryType;
  subject: string;
  message: string;
  submittedAt: string;
}

function escapeHtml(text: string): string {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

/**
 * Builds a cream/golden-orange/rich-black HTML notification email and plain-text fallback.
 */
export function buildContactNotificationEmail(data: InquiryEmailData): {
  subject: string;
  html: string;
  text: string;
} {
  const emailSubject = `New Portfolio Inquiry — ${data.inquiryType}`;
  const safeName = escapeHtml(data.fullName);
  const safeEmail = escapeHtml(data.email);
  const safeType = escapeHtml(data.inquiryType);
  const safeSubject = escapeHtml(data.subject);
  const safeMessage = escapeHtml(data.message).replace(/\n/g, "<br />");
  const safeDate = escapeHtml(data.submittedAt);

  const html = `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>${escapeHtml(emailSubject)}</title>
  </head>
  <body style="margin:0;padding:24px;background-color:#F1F2E7;font-family:'Plus Jakarta Sans',Arial,sans-serif;color:#19140E;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;margin:0 auto;background-color:#FFFFFF;border:1px solid #E5E3D8;border-radius:20px;overflow:hidden;">
      <tr>
        <td style="background-color:#19140E;padding:24px 28px;">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
            <tr>
              <td style="vertical-align:middle;">
                <span style="display:inline-block;width:36px;height:36px;line-height:36px;text-align:center;border-radius:999px;background-color:#FFAA00;color:#19140E;font-weight:800;font-size:14px;">AK</span>
                <span style="margin-left:10px;color:#F1F2E7;font-weight:700;font-size:16px;">Abhimanyu Kumar Portfolio</span>
              </td>
            </tr>
          </table>
          <h1 style="margin:18px 0 4px;color:#F1F2E7;font-size:20px;line-height:1.3;">${escapeHtml(emailSubject)}</h1>
          <p style="margin:0;color:#FFAA00;font-size:12px;">Submitted ${safeDate}</p>
        </td>
      </tr>
      <tr>
        <td style="padding:28px;">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin-bottom:20px;background-color:#F1F2E7;border-radius:14px;padding:16px;">
            <tr>
              <td style="padding:4px 0;font-size:13px;color:#57544D;"><strong style="color:#19140E;">Name:</strong> ${safeName}</td>
            </tr>
            <tr>
              <td style="padding:4px 0;font-size:13px;color:#57544D;"><strong style="color:#19140E;">Email:</strong> <a href="mailto:${safeEmail}" style="color:#A86500;">${safeEmail}</a></td>
            </tr>
            <tr>
              <td style="padding:4px 0;font-size:13px;color:#57544D;"><strong style="color:#19140E;">Inquiry Type:</strong> ${safeType}</td>
            </tr>
            <tr>
              <td style="padding:4px 0;font-size:13px;color:#57544D;"><strong style="color:#19140E;">Subject:</strong> ${safeSubject}</td>
            </tr>
          </table>
          <h2 style="margin:0 0 10px;font-size:14px;text-transform:uppercase;letter-spacing:0.06em;color:#A86500;">Message</h2>
          <div style="font-size:14px;line-height:1.65;color:#19140E;">${safeMessage}</div>
        </td>
      </tr>
      <tr>
        <td style="padding:16px 28px;border-top:1px solid #E5E3D8;font-size:12px;color:#77746C;">
          Reply directly to this email to respond to ${safeName}.
        </td>
      </tr>
    </table>
  </body>
</html>`;

  const text = [
    emailSubject,
    `Submitted: ${data.submittedAt}`,
    `Name: ${data.fullName}`,
    `Email: ${data.email}`,
    `Inquiry Type: ${data.inquiryType}`,
    `Subject: ${data.subject}`,
    "",
    "Message:",
    data.message,
  ].join("\n");

  return { subject: emailSubject, html, text };
}
