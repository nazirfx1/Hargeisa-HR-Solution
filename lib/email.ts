// Branded HTML + plain-text email templates for the contact pipeline.
// Table-based, inline-CSS markup for maximum email-client compatibility.
// Two audiences × two form kinds: employer enquiry and job-seeker application.

const NAVY = "#071B49";
const BLUE = "#0866E8";
const SKY = "#02ABF9";
const GREEN = "#059669";
const GREEN_SOFT = "#ECFDF5";
const INK = "#1E293B";
const MUTED = "#64748B";
const LINE = "#E2E8F0";
const BG = "#F6FAFF";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://hargeisa.softlinksolution.org"
).replace(/\/$/, "");
const LOGO_URL = `${SITE_URL}/brand/logo.png`;

export interface EnquiryData {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  role?: string;
  message: string;
  quiz?: string;
  hasCv: boolean;
}

export interface RenderedEmail {
  subject: string;
  html: string;
  text: string;
}

type Kind = "employer" | "seeker";

const KIND_LABEL: Record<Kind, string> = {
  employer: "Employer enquiry",
  seeker: "Job application",
};

// Visual identity per form kind — same brand shell, different accent.
const ACCENT: Record<Kind, { main: string; soft: string; softBg: string }> = {
  employer: { main: BLUE, soft: SKY, softBg: BG },
  seeker: { main: GREEN, soft: "#34D399", softBg: GREEN_SOFT },
};

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Wrap body HTML in the branded shell: header, accent bar, card, footer. */
function layout(opts: {
  kind: Kind;
  preheader: string;
  title: string;
  intro?: string;
  body: string;
}): string {
  const a = ACCENT[opts.kind];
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

    <!-- Accent bar (varies by form kind) -->
    <tr><td style="height:4px;border-radius:4px 4px 0 0;background:linear-gradient(90deg,${a.main},${a.soft});font-size:0;line-height:0;">&nbsp;</td></tr>

    <!-- Card -->
    <tr><td style="background:#ffffff;border:1px solid ${LINE};border-top:none;border-radius:0 0 16px 16px;padding:32px 32px 28px;box-shadow:0 8px 30px rgba(7,27,73,0.06);">
      <div style="display:inline-block;background:${a.softBg};border:1px solid ${a.main};color:${a.main};font-family:Arial,Helvetica,sans-serif;font-size:11px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;padding:6px 14px;border-radius:999px;margin-bottom:16px;">${KIND_LABEL[opts.kind]}</div>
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

function quizBlock(quiz: string): string {
  return `<div style="margin-top:24px;padding:16px 18px;background:${BG};border-left:3px solid ${SKY};border-radius:0 8px 8px 0;">
    <div style="font-family:Arial,Helvetica,sans-serif;font-size:11px;font-weight:700;letter-spacing:1.2px;text-transform:uppercase;color:${BLUE};margin-bottom:8px;">Needs-quiz results</div>
    <pre style="margin:0;font-family:'Courier New',monospace;font-size:12px;line-height:1.6;color:${INK};white-space:pre-wrap;word-break:break-word;">${escapeHtml(quiz)}</pre>
  </div>`;
}

function messageBlock(message: string): string {
  return `<div style="margin-top:24px;">
    <div style="font-family:Arial,Helvetica,sans-serif;font-size:11px;font-weight:700;letter-spacing:1.2px;text-transform:uppercase;color:${MUTED};margin-bottom:8px;">Message</div>
    <div style="padding:16px 18px;background:${BG};border-radius:10px;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.7;color:${INK};white-space:pre-wrap;word-break:break-word;">${escapeHtml(message)}</div>
  </div>`;
}

/** "What you sent us" summary card used in visitor confirmations. */
function submissionSummary(d: EnquiryData, kind: Kind): string {
  const rows = [
    row("Name", escapeHtml(d.name)),
    row("Email", escapeHtml(d.email)),
    d.phone ? row("Phone / WhatsApp", escapeHtml(d.phone)) : "",
    kind === "employer" && d.company
      ? row("Company", escapeHtml(d.company))
      : "",
    kind === "seeker" && d.role ? row("Role / Position", escapeHtml(d.role)) : "",
    kind === "seeker"
      ? row(
          "CV",
          d.hasCv
            ? '<span style="color:#059669;font-weight:600;">Attached to your application</span>'
            : '<span style="color:' + MUTED + ';">Not attached</span>',
        )
      : "",
  ].join("");

  return `<div style="margin-top:24px;">
    <div style="font-family:Arial,Helvetica,sans-serif;font-size:11px;font-weight:700;letter-spacing:1.2px;text-transform:uppercase;color:${MUTED};margin-bottom:4px;">What you sent us</div>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0">${rows}</table>
    ${messageBlock(d.message)}
    ${d.quiz ? quizBlock(d.quiz) : ""}
  </div>`;
}

function whatsappCta(): string {
  return `<table role="presentation" cellpadding="0" cellspacing="0" style="margin:24px 0 8px;">
    <tr><td style="border-radius:999px;background:${BLUE};">
      <a href="https://wa.me/252633143921" style="display:inline-block;padding:13px 28px;font-family:Arial,Helvetica,sans-serif;font-size:14px;font-weight:700;color:#ffffff;text-decoration:none;">Chat with us on WhatsApp</a>
    </td></tr>
  </table>`;
}

// ---------------------------------------------------------------------------
// ADMIN emails — internal notification to the HR team
// ---------------------------------------------------------------------------

/** Employer enquiry → admin. Shows only employer-form fields. */
export function adminEmployerEmail(d: EnquiryData): RenderedEmail {
  const subject = `New employer enquiry — ${d.name}`;
  const rows = [
    row("Name", escapeHtml(d.name)),
    row(
      "Email",
      `<a href="mailto:${escapeHtml(d.email)}" style="color:${BLUE};text-decoration:none;">${escapeHtml(d.email)}</a>`,
    ),
    d.phone ? row("Phone", escapeHtml(d.phone)) : "",
    d.company ? row("Company", escapeHtml(d.company)) : "",
  ].join("");

  const html = layout({
    kind: "employer",
    preheader: `New employer enquiry from ${d.name}`,
    title: "New employer enquiry",
    intro: "A company just reached out through the website contact form.",
    body: `
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0">${rows}</table>
      ${messageBlock(d.message)}
      ${d.quiz ? quizBlock(d.quiz) : ""}
      <p style="margin:24px 0 0;font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:1.6;color:${MUTED};">
        Reply directly to this email to respond to ${escapeHtml(d.name)} — the reply-to address is already set.
      </p>`,
  });

  const text = [
    "NEW EMPLOYER ENQUIRY",
    "",
    `Name:    ${d.name}`,
    `Email:   ${d.email}`,
    d.phone ? `Phone:   ${d.phone}` : null,
    d.company ? `Company: ${d.company}` : null,
    "",
    "Message:",
    d.message,
    d.quiz ? `\n--- Quiz results ---\n${d.quiz}` : null,
  ]
    .filter((l): l is string => l !== null)
    .join("\n");

  return { subject, html, text };
}

/** Job application → admin. Shows only seeker-form fields (incl. CV). */
export function adminSeekerEmail(d: EnquiryData): RenderedEmail {
  const subject = `New job application — ${d.name}`;
  const rows = [
    row("Name", escapeHtml(d.name)),
    row(
      "Email",
      `<a href="mailto:${escapeHtml(d.email)}" style="color:${GREEN};text-decoration:none;">${escapeHtml(d.email)}</a>`,
    ),
    d.phone ? row("Phone", escapeHtml(d.phone)) : "",
    d.role ? row("Role / Position", escapeHtml(d.role)) : "",
    row(
      "CV",
      d.hasCv
        ? '<span style="color:#059669;font-weight:600;">Attached to this email</span>'
        : '<span style="color:' + MUTED + ';">None attached</span>',
    ),
  ].join("");

  const html = layout({
    kind: "seeker",
    preheader: `New job application from ${d.name}`,
    title: "New job application",
    intro: "A candidate just applied through the website contact form.",
    body: `
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0">${rows}</table>
      ${messageBlock(d.message)}
      ${d.quiz ? quizBlock(d.quiz) : ""}
      <p style="margin:24px 0 0;font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:1.6;color:${MUTED};">
        Reply directly to this email to respond to ${escapeHtml(d.name)} — the reply-to address is already set.
      </p>`,
  });

  const text = [
    "NEW JOB APPLICATION",
    "",
    `Name:    ${d.name}`,
    `Email:   ${d.email}`,
    d.phone ? `Phone:   ${d.phone}` : null,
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

// ---------------------------------------------------------------------------
// VISITOR emails — branded thank-you / notification echoing their submission
// ---------------------------------------------------------------------------

/** Employer confirmation → visitor. */
export function confirmEmployerEmail(d: EnquiryData): RenderedEmail {
  const subject = "We received your enquiry — Hargeisa HR Solution";
  const html = layout({
    kind: "employer",
    preheader: "We received your enquiry — Hargeisa HR Solution",
    title: "Thank you for reaching out",
    intro: `Hello ${d.name}, thank you for contacting Hargeisa HR Solution. We've received your enquiry and our team will get back to you shortly — usually within one business day.`,
    body: `
      ${submissionSummary(d, "employer")}
      <p style="margin:24px 0 0;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.7;color:${INK};">
        No need to send it again — this email is your copy. If anything looks wrong or you'd like to add details, just reply to this message or reach us directly.
      </p>
      ${whatsappCta()}
      <p style="margin:16px 0 0;font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:1.7;color:${MUTED};">
        You can also reach us at
        <a href="mailto:hargeisa-hr@gmail.com" style="color:${BLUE};text-decoration:none;">hargeisa-hr@gmail.com</a>
        or call/WhatsApp <strong>+252 63 3143921</strong>.
      </p>`,
  });

  const text = [
    `Hello ${d.name},`,
    "",
    "Thank you for contacting Hargeisa HR Solution. We've received your enquiry and our team will get back to you shortly — usually within one business day.",
    "",
    "WHAT YOU SENT US",
    `Name:    ${d.name}`,
    `Email:   ${d.email}`,
    d.phone ? `Phone:   ${d.phone}` : null,
    d.company ? `Company: ${d.company}` : null,
    "",
    "Message:",
    d.message,
    "",
    "This email is your copy — no need to send it again. To add details, reply to this message or reach us on WhatsApp: +252 63 3143921 / hargeisa-hr@gmail.com",
    "",
    "— Hargeisa HR Solution, Hargeisa, Somaliland",
  ]
    .filter((l): l is string => l !== null)
    .join("\n");

  return { subject, html, text };
}

/** Job-seeker confirmation → visitor. */
export function confirmSeekerEmail(d: EnquiryData): RenderedEmail {
  const subject = "We received your application — Hargeisa HR Solution";
  const html = layout({
    kind: "seeker",
    preheader: "We received your application — Hargeisa HR Solution",
    title: "Application received",
    intro: `Hello ${d.name}, thank you for applying to Hargeisa HR Solution. We've received your application${d.hasCv ? " and your CV" : ""} and our team will review it and contact you about next steps.`,
    body: `
      ${submissionSummary(d, "seeker")}
      <p style="margin:24px 0 0;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.7;color:${INK};">
        No need to apply again — this email is your copy. If you'd like to add anything, just reply to this message or reach us directly.
      </p>
      ${whatsappCta()}
      <p style="margin:16px 0 0;font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:1.7;color:${MUTED};">
        You can also reach us at
        <a href="mailto:hargeisa-hr@gmail.com" style="color:${BLUE};text-decoration:none;">hargeisa-hr@gmail.com</a>
        or call/WhatsApp <strong>+252 63 3143921</strong>.
      </p>`,
  });

  const text = [
    `Hello ${d.name},`,
    "",
    "Thank you for applying to Hargeisa HR Solution. We've received your application and our team will review it and contact you about next steps.",
    "",
    "WHAT YOU SENT US",
    `Name:    ${d.name}`,
    `Email:   ${d.email}`,
    d.phone ? `Phone:   ${d.phone}` : null,
    d.role ? `Role:    ${d.role}` : null,
    `CV:      ${d.hasCv ? "attached" : "none"}`,
    "",
    "Message:",
    d.message,
    "",
    "This email is your copy — no need to apply again. To add details, reply to this message or reach us on WhatsApp: +252 63 3143921 / hargeisa-hr@gmail.com",
    "",
    "— Hargeisa HR Solution, Hargeisa, Somaliland",
  ]
    .filter((l): l is string => l !== null)
    .join("\n");

  return { subject, html, text };
}
