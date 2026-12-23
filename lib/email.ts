// Branded HTML + plain-text email templates for the contact pipeline.
// Table-based, inline-CSS markup for maximum email-client compatibility.

const NAVY = "#071B49";
const BLUE = "#0866E8";
const SKY = "#02ABF9";
const INK = "#1E293B";
const MUTED = "#64748B";
const LINE = "#E2E8F0";
const BG = "#F6FAFF";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://hargeisa-hr.com"
).replace(/\/$/, "");
const LOGO_URL = `${SITE_URL}/brand/logo.png`;

export interface AdminEmailData {
  kind: "employer" | "seeker";
  name: string;
  email: string;
  phone?: string;
  company?: string;
  role?: string;
  message: string;
  quiz?: string;
  hasCv: boolean;
}

export interface ConfirmationEmailData {
  kind: "employer" | "seeker";
  name: string;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Wrap body HTML in the branded shell: gradient header, card, footer. */
function layout(opts: {
  preheader: string;
  badge?: string;
  title: string;
  intro?: string;
  body: string;
}): string {
  return `<!DOCTYPE html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<meta name="x-apple-disable-message-reformatting" />
<title>${escapeHtml(opts.title)}</title>
</head>
<body style="margin:0;padding:0;background:${BG};-webkit-font-smoothing:antialiased;">
<div style="display:none;max-height:0;overflow:hidden;mso-hide:all;">${escapeHtml(opts.preheader)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${BG};">
<tr><td align="center" style="padding:32px 16px;">

  <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;">
    <!-- Brand header -->
    <tr><td style="padding:0 8px 20px;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
        <tr>
          <td style="vertical-align:middle;">
            <img src="${LOGO_URL}" width="44" height="44" alt="Hargeisa HR Solution" style="display:block;border:0;border-radius:10px;" />
          </td>
          <td style="vertical-align:middle;padding-left:12px;">
            <div style="font-family:Arial,Helvetica,sans-serif;font-size:17px;font-weight:700;letter-spacing:0.4px;color:${NAVY};">HARGEISA HR SOLUTION</div>
            <div style="font-family:Arial,Helvetica,sans-serif;font-size:11px;letter-spacing:1.5px;text-transform:uppercase;color:${BLUE};">HR solutions for Hargeisa &amp; beyond</div>
          </td>
        </tr>
      </table>
    </td></tr>

    <!-- Accent bar -->
    <tr><td style="height:4px;border-radius:4px 4px 0 0;background:linear-gradient(90deg,${BLUE},${SKY});font-size:0;line-height:0;">&nbsp;</td></tr>

    <!-- Card -->
    <tr><td style="background:#ffffff;border:1px solid ${LINE};border-top:none;border-radius:0 0 16px 16px;padding:32px 32px 28px;box-shadow:0 8px 30px rgba(7,27,73,0.06);">
      ${opts.badge ? `<div style="display:inline-block;background:${BG};border:1px solid ${BLUE};color:${BLUE};font-family:Arial,Helvetica,sans-serif;font-size:11px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;padding:6px 14px;border-radius:999px;margin-bottom:16px;">${escapeHtml(opts.badge)}</div>` : ""}
      <h1 style="margin:0 0 12px;font-family:Arial,Helvetica,sans-serif;font-size:24px;line-height:1.25;font-weight:700;color:${NAVY};">${escapeHtml(opts.title)}</h1>
      ${opts.intro ? `<p style="margin:0 0 24px;font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.6;color:${MUTED};">${opts.intro}</p>` : ""}
      ${opts.body}
    </td></tr>

    <!-- Footer -->
    <tr><td style="padding:24px 8px 0;text-align:center;">
      <p style="margin:0 0 6px;font-family:Arial,Helvetica,sans-serif;font-size:12px;line-height:1.6;color:${MUTED};">
        Hargeisa HR Solution · Hargeisa, Somaliland<br/>
        <a href="mailto:hargeisa-hr@gmail.com" style="color:${BLUE};text-decoration:none;">hargeisa-hr@gmail.com</a>
        &nbsp;·&nbsp; WhatsApp +252 63 3143921
      </p>
      <p style="margin:0;font-family:Arial,Helvetica,sans-serif;font-size:11px;color:${MUTED};opacity:0.75;">
        You received this email because someone submitted the contact form at our website.
      </p>
    </td></tr>
  </table>

</td></tr>
</table>
</body>
</html>`;
}

function row(label: string, valueHtml: string): string {
  return `<tr>
    <td style="padding:10px 0;border-bottom:1px solid ${LINE};font-family:Arial,Helvetica,sans-serif;font-size:12px;font-weight:700;letter-spacing:0.8px;text-transform:uppercase;color:${MUTED};width:140px;vertical-align:top;">${label}</td>
    <td style="padding:10px 0;border-bottom:1px solid ${LINE};font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.5;color:${INK};vertical-align:top;">${valueHtml}</td>
  </tr>`;
}

/** Internal notification sent to the HR team. */
export function adminEmail(d: AdminEmailData): {
  subject: string;
  html: string;
  text: string;
} {
  const isEmployer = d.kind === "employer";
  const subject = isEmployer
    ? `New employer enquiry — ${d.name}`
    : `New job application — ${d.name}`;

  const rows = [
    row("Name", escapeHtml(d.name)),
    row(
      "Email",
      `<a href="mailto:${escapeHtml(d.email)}" style="color:${BLUE};text-decoration:none;">${escapeHtml(d.email)}</a>`,
    ),
    d.phone ? row("Phone", escapeHtml(d.phone)) : "",
    d.company ? row("Company", escapeHtml(d.company)) : "",
    d.role ? row("Role", escapeHtml(d.role)) : "",
    row(
      "CV",
      d.hasCv
        ? '<span style="color:#059669;font-weight:600;">Attached to this email</span>'
        : '<span style="color:' +
          MUTED +
          ';">None attached</span>',
    ),
  ].join("");

  const quizBlock = d.quiz
    ? `<div style="margin-top:24px;padding:16px 18px;background:${BG};border-left:3px solid ${SKY};border-radius:0 8px 8px 0;">
         <div style="font-family:Arial,Helvetica,sans-serif;font-size:11px;font-weight:700;letter-spacing:1.2px;text-transform:uppercase;color:${BLUE};margin-bottom:8px;">Needs-quiz results</div>
         <pre style="margin:0;font-family:'Courier New',monospace;font-size:12px;line-height:1.6;color:${INK};white-space:pre-wrap;word-break:break-word;">${escapeHtml(d.quiz)}</pre>
       </div>`
    : "";

  const html = layout({
    preheader: `${isEmployer ? "New employer enquiry" : "New job application"} from ${d.name}`,
    badge: isEmployer ? "Employer enquiry" : "Job application",
    title: isEmployer ? "New employer enquiry" : "New job application",
    intro: `A new ${isEmployer ? "enquiry" : "application"} just came in through the website contact form.`,
    body: `
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0">${rows}</table>
      <div style="margin-top:24px;">
        <div style="font-family:Arial,Helvetica,sans-serif;font-size:11px;font-weight:700;letter-spacing:1.2px;text-transform:uppercase;color:${MUTED};margin-bottom:8px;">Message</div>
        <div style="padding:16px 18px;background:${BG};border-radius:10px;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.7;color:${INK};white-space:pre-wrap;word-break:break-word;">${escapeHtml(d.message)}</div>
      </div>
      ${quizBlock}
      <p style="margin:24px 0 0;font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:1.6;color:${MUTED};">
        Reply directly to this email to respond to ${escapeHtml(d.name)} — the reply-to address is already set.
      </p>`,
  });

  const text = [
    `${isEmployer ? "NEW EMPLOYER ENQUIRY" : "NEW JOB APPLICATION"}`,
    "",
    `Name:    ${d.name}`,
    `Email:   ${d.email}`,
    d.phone ? `Phone:   ${d.phone}` : null,
    d.company ? `Company: ${d.company}` : null,
    d.role ? `Role:    ${d.role}` : null,
    `CV:      ${d.hasCv ? "attached" : "none"}`,
    "",
    "Message:",
    d.message,
    d.quiz ? `\n--- Quiz results ---\n${d.quiz}` : null,
  ]
    .filter((l): l is string => l !== null)
    .join("\n");

  return { subject, html, text };
}

/** Auto-reply confirmation sent to the person who submitted the form. */
export function confirmationEmail(d: ConfirmationEmailData): {
  subject: string;
  html: string;
  text: string;
} {
  const isEmployer = d.kind === "employer";
  const subject = isEmployer
    ? "We received your enquiry — Hargeisa HR Solution"
    : "We received your application — Hargeisa HR Solution";

  const title = isEmployer
    ? "Thank you for reaching out"
    : "Application received";
  const intro = isEmployer
    ? `Hello ${d.name}, thank you for contacting Hargeisa HR Solution. We've received your enquiry and our team will get back to you shortly.`
    : `Hello ${d.name}, thank you for applying to Hargeisa HR Solution. We've received your application and our team will review it and contact you about next steps.`;

  const cta = `
    <table role="presentation" cellpadding="0" cellspacing="0" style="margin:24px 0 8px;">
      <tr><td style="border-radius:999px;background:${BLUE};">
        <a href="https://wa.me/252633143921" style="display:inline-block;padding:13px 28px;font-family:Arial,Helvetica,sans-serif;font-size:14px;font-weight:700;color:#ffffff;text-decoration:none;">Chat with us on WhatsApp</a>
      </td></tr>
    </table>`;

  const html = layout({
    preheader: "We received your message — Hargeisa HR Solution",
    badge: "Confirmation",
    title,
    intro,
    body: `
      <p style="margin:0 0 16px;font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.7;color:${INK};">
        In the meantime, feel free to browse our open roles or send us a message directly — we typically respond within one business day.
      </p>
      ${cta}
      <p style="margin:16px 0 0;font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:1.7;color:${MUTED};">
        You can also reach us at
        <a href="mailto:hargeisa-hr@gmail.com" style="color:${BLUE};text-decoration:none;">hargeisa-hr@gmail.com</a>
        or call/WhatsApp <strong>+252 63 3143921</strong>.
      </p>`,
  });

  const text = [
    `Hello ${d.name},`,
    "",
    isEmployer
      ? "Thank you for contacting Hargeisa HR Solution. We've received your enquiry and our team will get back to you shortly."
      : "Thank you for applying to Hargeisa HR Solution. We've received your application and our team will review it and contact you about next steps.",
    "",
    "If you have any urgent questions, reach us on WhatsApp: +252 63 3143921",
    "or email: hargeisa-hr@gmail.com",
    "",
    "— Hargeisa HR Solution, Hargeisa, Somaliland",
  ].join("\n");

  return { subject, html, text };
}
