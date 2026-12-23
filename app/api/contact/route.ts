import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_BODY_FIELD = 5000;
const MAX_CV_BYTES = 4 * 1024 * 1024; // 4 MB

const TO_EMAIL = process.env.CONTACT_TO_EMAIL ?? "hargeisa-hr@gmail.com";
// TODO(production): onboarding@resend.dev only delivers to the Resend account owner.
// Add a verified domain in Resend and set CONTACT_FROM_EMAIL to e.g.
// "Hargeisa HR Solution <noreply@yourdomain.com>" before going live.
const FROM_EMAIL =
  process.env.CONTACT_FROM_EMAIL ??
  "Hargeisa HR Solution <onboarding@resend.dev>";

// --- In-memory rate limit: max 5 submissions per hour per IP ---
const RATE_LIMIT = 5;
const RATE_WINDOW_MS = 60 * 60 * 1000;
const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (hits.get(ip) ?? []).filter(
    (t) => now - t < RATE_WINDOW_MS,
  );
  if (timestamps.length >= RATE_LIMIT) {
    hits.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  hits.set(ip, timestamps);
  // opportunistic cleanup so the map doesn't grow unbounded
  if (hits.size > 5000) {
    for (const [key, arr] of hits) {
      const kept = arr.filter((t) => now - t < RATE_WINDOW_MS);
      if (kept.length === 0) hits.delete(key);
      else hits.set(key, kept);
    }
  }
  return false;
}

function clientIp(req: NextRequest): string {
  const fwd = req.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0].trim();
  return req.headers.get("x-real-ip") ?? "unknown";
}

function isValidCvType(name: string, type: string): boolean {
  const ext = name.toLowerCase().split(".").pop() ?? "";
  const mimeOk = ["application/pdf", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"].includes(type);
  const extOk = ext === "pdf" || ext === "docx";
  return mimeOk || extOk;
}

/** Check magic bytes: "%PDF" for PDF, "PK\x03\x04" zip header for DOCX. */
async function hasValidMagicBytes(buf: Uint8Array): Promise<boolean> {
  if (buf.length < 4) return false;
  if (buf[0] === 0x25 && buf[1] === 0x50 && buf[2] === 0x44 && buf[3] === 0x46) {
    return true; // %PDF
  }
  if (buf[0] === 0x50 && buf[1] === 0x4b && buf[2] === 0x03 && buf[3] === 0x04) {
    return true; // PK zip (docx)
  }
  return false;
}

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();

    // Honeypot: silently accept bot submissions
    const honeypot = formData.get("website");
    if (typeof honeypot === "string" && honeypot.trim() !== "") {
      return NextResponse.json({ ok: true });
    }

    if (rateLimited(clientIp(req))) {
      return NextResponse.json(
        { ok: false, error: "rate_limited" },
        { status: 429 },
      );
    }

    const kind = String(formData.get("kind") ?? "");
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const phone = String(formData.get("phone") ?? "").trim();
    const company = String(formData.get("company") ?? "").trim();
    const role = String(formData.get("role") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();
    const consentRaw = String(formData.get("consent") ?? "").toLowerCase();
    const quiz = String(formData.get("quiz") ?? "").trim();

    const errors: string[] = [];
    if (kind !== "employer" && kind !== "seeker") errors.push("kind");
    if (name.length < 2 || name.length > 100) errors.push("name");
    if (!EMAIL_RE.test(email)) errors.push("email");
    if (message.length < 10 || message.length > MAX_BODY_FIELD) errors.push("message");
    if (!["on", "true", "yes"].includes(consentRaw)) errors.push("consent");

    // Optional CV file
    const cvField = formData.get("cv");
    let cv: File | null = null;
    if (cvField instanceof File && cvField.size > 0) {
      if (cvField.size > MAX_CV_BYTES) {
        errors.push("cv_size");
      } else if (!isValidCvType(cvField.name, cvField.type)) {
        errors.push("cv_type");
      } else {
        const head = new Uint8Array(await cvField.slice(0, 8).arrayBuffer());
        if (!(await hasValidMagicBytes(head))) {
          errors.push("cv_type");
        } else {
          cv = cvField;
        }
      }
    }

    if (errors.length > 0) {
      return NextResponse.json(
        { ok: false, error: "validation", fields: errors },
        { status: 400 },
      );
    }

    const lines = [
      `Kind: ${kind}`,
      `Name: ${name}`,
      `Email: ${email}`,
      phone ? `Phone: ${phone}` : null,
      company ? `Company: ${company}` : null,
      role ? `Role / Position: ${role}` : null,
      "",
      "Message:",
      message,
    ].filter((l): l is string => l !== null);

    if (quiz) {
      lines.push("", "--- Quiz results ---", quiz);
    }

    const subject =
      kind === "employer"
        ? `New employer enquiry — ${name}`
        : `New job application — ${name}`;

    // Dev fallback: without RESEND_API_KEY, log and accept so the form works locally.
    if (!process.env.RESEND_API_KEY) {
      console.info("[contact] RESEND_API_KEY missing — logging submission:\n", {
        to: TO_EMAIL,
        subject,
        fields: { kind, name, email, phone, company, role },
        hasCv: Boolean(cv),
        quiz: quiz || null,
      });
      return NextResponse.json({ ok: true, dev: true });
    }

    const resend = new Resend(process.env.RESEND_API_KEY);

    // 1) Notify the team
    const { error } = await resend.emails.send({
      from: FROM_EMAIL,
      to: TO_EMAIL,
      replyTo: email,
      subject,
      text: lines.join("\n"),
      attachments: cv
        ? [
            {
              filename: cv.name || "cv.pdf",
              content: Buffer.from(await cv.arrayBuffer()).toString("base64"),
            },
          ]
        : undefined,
    });

    if (error) {
      console.error("[contact] Resend error:", error);
      return NextResponse.json({ ok: false }, { status: 500 });
    }

    // 2) Auto-reply confirmation to the visitor (best-effort)
    const confirmSubject =
      kind === "employer"
        ? "We received your enquiry — Hargeisa HR Solution"
        : "We received your application — Hargeisa HR Solution";
    const confirmText = [
      `Hello ${name},`,
      "",
      kind === "employer"
        ? "Thank you for contacting Hargeisa HR Solution. We've received your enquiry and our team will get back to you shortly."
        : "Thank you for applying to Hargeisa HR Solution. We've received your application and our team will review it and contact you about next steps.",
      "",
      "If you have any urgent questions, you can reach us on WhatsApp: +252 63 3143921",
      "or email: hargeisa-hr@gmail.com",
      "",
      "— Hargeisa HR Solution, Hargeisa, Somaliland",
    ].join("\n");

    const { error: confirmError } = await resend.emails.send({
      from: FROM_EMAIL,
      to: email,
      replyTo: TO_EMAIL,
      subject: confirmSubject,
      text: confirmText,
    });

    if (confirmError) {
      // Don't fail the submission if only the auto-reply fails
      console.error("[contact] Confirmation email error:", confirmError);
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[contact] Unexpected error:", err);
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
