import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import {
  adminEmployerEmail,
  adminSeekerEmail,
  confirmEmployerEmail,
  confirmSeekerEmail,
  type EnquiryData,
} from "@/lib/email";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_BODY_FIELD = 5000;
const MAX_CV_BYTES = 4 * 1024 * 1024; // 4 MB

const TO_EMAIL = process.env.CONTACT_TO_EMAIL ?? "nazirfxone@gmail.com";
// Sending domain hargeisa.softlinksolution.org is verified in Resend.
// Override via CONTACT_FROM_EMAIL if the sender address ever changes.
const FROM_EMAIL =
  process.env.CONTACT_FROM_EMAIL ??
  "Hargeisa HR Solution <noreply@hargeisa.softlinksolution.org>";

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

type CvKind = "pdf" | "docx";

/**
 * Verify the uploaded file's real content — extension and MIME type are
 * client-controlled and meaningless, so we sniff the bytes instead:
 * - PDF: "%PDF-" header plus a "%%EOF" marker in the trailing bytes
 * - DOCX: ZIP container ("PK") that actually contains word/document.xml
 *   (a bare ZIP renamed .docx does NOT pass)
 */
function detectCvContent(buf: Uint8Array): CvKind | null {
  if (buf.length < 8) return null;
  const node = Buffer.from(buf.buffer, buf.byteOffset, buf.byteLength);

  const isPdf =
    buf[0] === 0x25 && // %
    buf[1] === 0x50 && // P
    buf[2] === 0x44 && // D
    buf[3] === 0x46 && // F
    buf[4] === 0x2d; // -
  if (isPdf) {
    const tail = node.subarray(Math.max(0, node.length - 4096));
    return tail.includes("%%EOF") ? "pdf" : null;
  }

  const isZip =
    buf[0] === 0x50 && // P
    buf[1] === 0x4b && // K
    (buf[2] === 0x03 || buf[2] === 0x05 || buf[2] === 0x07) &&
    (buf[3] === 0x04 || buf[3] === 0x06 || buf[3] === 0x08);
  if (isZip) {
    // OPC spec uses forward slashes; accept backslashes too for tools
    // that emit Windows-style entry names.
    return node.includes("word/document.xml") ||
      node.includes("word\\document.xml")
      ? "docx"
      : null;
  }

  return null;
}

/** Reduce an uploaded filename to a safe attachment name. */
function sanitizeCvFilename(name: string, ext: CvKind): string {
  const base = (name.split(/[\\/]/).pop() ?? "")
    .replace(/\.[A-Za-z0-9]{1,8}$/, "") // drop any existing extension
    .replace(/[^A-Za-z0-9._ -]/g, "_")
    .replace(/\.{2,}/g, ".")
    .trim()
    .slice(0, 80);
  return `${base || "cv"}.${ext}`;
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

    // Optional CV file — content-sniffed, never trusted by name/MIME
    const cvField = formData.get("cv");
    let cv: { name: string; content: string } | null = null;
    if (cvField instanceof File && cvField.size > 0) {
      if (cvField.size > MAX_CV_BYTES) {
        errors.push("cv_size");
      } else {
        const buf = new Uint8Array(await cvField.arrayBuffer());
        const detected = detectCvContent(buf);
        if (!detected) {
          errors.push("cv_type");
        } else {
          cv = {
            name: sanitizeCvFilename(cvField.name, detected),
            content: Buffer.from(buf).toString("base64"),
          };
        }
      }
    }

    if (errors.length > 0) {
      return NextResponse.json(
        { ok: false, error: "validation", fields: errors },
        { status: 400 },
      );
    }

    const isEmployer = kind === "employer";
    const enquiry: EnquiryData = {
      name,
      email,
      phone: phone || undefined,
      company: company || undefined,
      role: role || undefined,
      message,
      quiz: quiz || undefined,
      hasCv: Boolean(cv),
    };
    const admin = isEmployer
      ? adminEmployerEmail(enquiry)
      : adminSeekerEmail(enquiry);

    // Dev fallback: without RESEND_API_KEY, log and accept so the form works locally.
    if (!process.env.RESEND_API_KEY) {
      console.info("[contact] RESEND_API_KEY missing — logging submission:\n", {
        to: TO_EMAIL,
        subject: admin.subject,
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
      subject: admin.subject,
      html: admin.html,
      text: admin.text,
      attachments: cv
        ? [{ filename: cv.name, content: cv.content }]
        : undefined,
    });

    if (error) {
      console.error("[contact] Resend error:", error);
      return NextResponse.json({ ok: false }, { status: 500 });
    }

    // 2) Auto-reply confirmation to the visitor (best-effort)
    const confirm = isEmployer
      ? confirmEmployerEmail(enquiry)
      : confirmSeekerEmail(enquiry);

    const { error: confirmError } = await resend.emails.send({
      from: FROM_EMAIL,
      to: email,
      replyTo: TO_EMAIL,
      subject: confirm.subject,
      html: confirm.html,
      text: confirm.text,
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
