"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CheckCircle2, Mail, Phone } from "lucide-react";
import { site } from "@/content/site";
import { useSite } from "@/components/providers";
import WhatsAppIcon from "@/components/WhatsAppIcon";

const QUIZ_KEY = "hhr-quiz";
const APPLY_KEY = "hhr-apply";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Tab = "employer" | "seeker";
type Status = "idle" | "sending" | "success" | "error";
type Errors = Partial<
  Record<"name" | "email" | "message" | "consent" | "cv", string>
>;

interface EnquiryFormProps {
  kind: Tab;
  quizJson: string;
  applyJob: string;
}

function EnquiryForm({ kind, quizJson, applyJob }: EnquiryFormProps) {
  const { t } = useSite();
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [consent, setConsent] = useState(false);

  if (status === "success") {
    return (
      <div className="flex min-h-40 flex-col items-center justify-center rounded-xl border border-emerald-500/40 bg-emerald-50 p-8 text-center dark:bg-emerald-500/10">
        <CheckCircle2 className="h-12 w-12 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
        <p className="mt-4 text-lg font-semibold text-ink dark:text-white">{t.contact.success}</p>
      </div>
    );
  }

  if (status === "error") {
    return (
      <div className="flex min-h-40 flex-col items-center justify-center rounded-xl border border-red-400/40 bg-red-50 p-8 text-center dark:bg-red-500/10">
        <p className="text-lg font-semibold text-ink dark:text-white">{t.contact.error}</p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-4 inline-flex min-h-11 items-center rounded-full border border-ink/20 px-5 font-semibold text-ink transition hover:border-royal hover:text-royal dark:border-white/25 dark:text-white dark:hover:border-cyan dark:hover:text-cyan"
        >
          OK
        </button>
      </div>
    );
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);

    const next: Errors = {};
    const name = String(fd.get("name") ?? "").trim();
    const email = String(fd.get("email") ?? "").trim();
    const message = String(fd.get("message") ?? "").trim();
    const consent = fd.get("consent") === "on";
    const cv = fd.get("cv");

    if (name.length < 2 || name.length > 100) next.name = t.contact.required;
    if (!EMAIL_RE.test(email)) next.email = t.contact.invalidEmail;
    if (message.length < 10 || message.length > 5000)
      next.message = t.contact.tooShort;
    if (!consent) next.consent = t.contact.required;
    if (cv instanceof File && cv.size > 0) {
      const ext = cv.name.toLowerCase().split(".").pop() ?? "";
      const okType = ["application/pdf", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"].includes(cv.type);
      if (cv.size > 4 * 1024 * 1024 || !(okType || ext === "pdf" || ext === "docx")) {
        next.cv = t.contact.cvInvalid;
      }
    }

    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        body: fd,
      });
      const data: { ok?: boolean; fields?: string[] } = await res
        .json()
        .catch(() => ({}));
      if (res.ok && data.ok) {
        try {
          sessionStorage.removeItem(APPLY_KEY);
        } catch {
          // ignore
        }
        setStatus("success");
      } else if (res.status === 400 && Array.isArray(data.fields)) {
        const mapped: Errors = {};
        for (const f of data.fields) {
          if (f === "name" || f === "email" || f === "consent") {
            mapped[f] =
              f === "email" ? t.contact.invalidEmail : t.contact.required;
          } else if (f === "message") {
            mapped.message = t.contact.tooShort;
          } else if (f === "cv_size" || f === "cv_type") {
            mapped.cv = t.contact.cvInvalid;
          }
        }
        if (Object.keys(mapped).length > 0) {
          setErrors(mapped);
          setStatus("idle");
        } else {
          setStatus("error");
        }
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  const inputCls =
    "mt-1.5 w-full rounded-lg border border-ink/20 bg-white px-4 py-3 text-sm text-ink placeholder:text-ink/40 min-h-12 focus:border-royal focus:outline-none dark:border-white/20 dark:bg-white/5 dark:text-white dark:placeholder:text-ice/40 dark:focus:border-cyan";
  const labelCls = "block text-sm font-medium text-ink/80 dark:text-ice/90";
  const errCls = "mt-1 text-xs font-medium text-red-600 dark:text-red-300";

  return (
    <form
      onSubmit={handleSubmit}
      encType="multipart/form-data"
      className="rounded-2xl border border-ink/10 bg-white p-5 card-shadow sm:p-6 dark:border-white/10 dark:bg-white/5"
      noValidate
    >
      <input type="hidden" name="kind" value={kind} />
      {quizJson && <input type="hidden" name="quiz" value={quizJson} />}
      {/* honeypot — hidden from humans, bots fill it */}
      <div className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
        <label>
          Website
          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
          />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={`${kind}-name`} className={labelCls}>
            {t.contact.name} <span className="text-royal dark:text-cyan">*</span>
          </label>
          <input
            id={`${kind}-name`}
            name="name"
            type="text"
            required
            className={inputCls}
            autoComplete="name"
          />
          {errors.name && <p className={errCls}>{errors.name}</p>}
        </div>
        <div>
          <label htmlFor={`${kind}-email`} className={labelCls}>
            {t.contact.email} <span className="text-royal dark:text-cyan">*</span>
          </label>
          <input
            id={`${kind}-email`}
            name="email"
            type="email"
            required
            className={inputCls}
            autoComplete="email"
          />
          {errors.email && <p className={errCls}>{errors.email}</p>}
        </div>
        <div>
          <label htmlFor={`${kind}-phone`} className={labelCls}>
            {t.contact.phone}
          </label>
          <input
            id={`${kind}-phone`}
            name="phone"
            type="tel"
            className={inputCls}
            autoComplete="tel"
          />
        </div>
        {kind === "employer" ? (
          <div>
            <label htmlFor={`${kind}-company`} className={labelCls}>
              {t.contact.company}
            </label>
            <input
              id={`${kind}-company`}
              name="company"
              type="text"
              className={inputCls}
              autoComplete="organization"
            />
          </div>
        ) : (
          <div>
            <label htmlFor={`${kind}-role`} className={labelCls}>
              {t.contact.role}
            </label>
            <input
              id={`${kind}-role`}
              name="role"
              type="text"
              className={inputCls}
            />
          </div>
        )}
      </div>

      <div className="mt-4">
        <label htmlFor={`${kind}-message`} className={labelCls}>
          {t.contact.message} <span className="text-royal dark:text-cyan">*</span>
        </label>
        <textarea
          id={`${kind}-message`}
          name="message"
          required
          rows={5}
          defaultValue={
            applyJob ? `Position: ${applyJob}` : undefined
          }
          className={`${inputCls} resize-y`}
        />
        {errors.message && <p className={errCls}>{errors.message}</p>}
      </div>

      {kind === "seeker" && (
        <div className="mt-4">
          <label htmlFor={`${kind}-cv`} className={labelCls}>
            {t.contact.cv}
          </label>
          <input
            id={`${kind}-cv`}
            name="cv"
            type="file"
            accept=".pdf,.docx"
            className="mt-1.5 w-full text-sm text-ink/70 file:mr-4 file:rounded-full file:border-0 file:bg-royal file:px-4 file:py-2.5 file:text-sm file:font-semibold file:text-white dark:text-ice/80"
          />
          {errors.cv && <p className={errCls}>{errors.cv}</p>}
        </div>
      )}

      <div className="mt-4">
        <label className="flex items-start gap-3 text-sm text-ink/80 dark:text-ice/80">
          <input
            type="checkbox"
            name="consent"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            className="mt-1 h-5 w-5 shrink-0 accent-[#02abf9]"
          />
          <span>{t.contact.consent}</span>
        </label>
        {errors.consent && <p className={errCls}>{errors.consent}</p>}
      </div>

      <button
        type="submit"
        disabled={status === "sending" || !consent}
        className="mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-full brand-gradient px-6 font-semibold text-white shadow-lg shadow-royal/30 transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {status === "sending"
          ? t.contact.sending
          : kind === "employer"
            ? t.contact.submitEmployer
            : t.contact.submitSeeker}
      </button>
    </form>
  );
}

export default function ContactSection() {
  const { t } = useSite();
  const [tab, setTab] = useState<Tab>("employer");
  const [quizJson, setQuizJson] = useState("");
  const [applyJob, setApplyJob] = useState("");

  useEffect(() => {
    const read = () => {
      try {
        const raw = sessionStorage.getItem(QUIZ_KEY);
        if (raw) setQuizJson(raw);
      } catch {
        // ignore
      }
    };
    queueMicrotask(read);
    // Quiz may be completed after this section mounted — re-read on demand.
    window.addEventListener("hhr:quiz", read);
    return () => window.removeEventListener("hhr:quiz", read);
  }, []);

  // Switch to a tab and focus its first field once mounted.
  const goToTab = useCallback((target: Tab) => {
    setTab(target);
    window.setTimeout(() => {
      document
        .getElementById(`${target}-name`)
        ?.focus({ preventScroll: true });
    }, 350);
  }, []);
  const goToSeeker = useCallback(() => goToTab("seeker"), [goToTab]);

  useEffect(() => {
    const readApply = () => {
      try {
        setApplyJob(sessionStorage.getItem(APPLY_KEY) ?? "");
      } catch {
        // ignore
      }
    };
    const activate = () => {
      readApply();
      goToSeeker();
    };
    const activateEmployer = () => goToTab("employer");
    queueMicrotask(readApply);
    window.addEventListener("hhr:apply", activate);
    window.addEventListener("hhr:seeker", activate);
    window.addEventListener("hhr:employer", activateEmployer);
    return () => {
      window.removeEventListener("hhr:apply", activate);
      window.removeEventListener("hhr:seeker", activate);
      window.removeEventListener("hhr:employer", activateEmployer);
    };
  }, [goToTab, goToSeeker]);

  const waUrl = `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(site.contact.whatsappMessage)}`;

  return (
    <section id="contact" className="bg-ice py-14 text-ink dark:bg-midnight dark:text-white sm:py-20">
      {/* brand gradient accent bar */}
      <div className="brand-gradient h-1 w-full" aria-hidden="true" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="font-heading text-center text-2xl font-bold sm:text-3xl">
          {t.contact.title}
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-center text-ink/70 dark:text-ice/70">
          {t.contact.subtitle}
        </p>

        <div className="mx-auto mt-8 grid max-w-5xl gap-8 lg:grid-cols-[1fr_1.4fr]">
          {/* direct contact card */}
          <div className="h-fit rounded-2xl border border-ink/10 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-white/5">
            <h3 className="font-heading text-lg font-semibold">{t.footer.contactTitle}</h3>
            <ul className="mt-4 space-y-4">
              <li>
                <a
                  href={`mailto:${site.contact.email}`}
                  className="flex min-h-11 items-center gap-3 text-ink/80 transition hover:text-royal dark:text-ice/90 dark:hover:text-cyan"
                >
                  <Mail className="h-5 w-5 shrink-0 text-royal dark:text-cyan" aria-hidden="true" />
                  <span className="break-all">{site.contact.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={site.contact.phoneHref}
                  className="flex min-h-11 items-center gap-3 text-ink/80 transition hover:text-royal dark:text-ice/90 dark:hover:text-cyan"
                >
                  <Phone className="h-5 w-5 shrink-0 text-royal dark:text-cyan" aria-hidden="true" />
                  {site.contact.phone}
                </a>
              </li>
              <li>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-11 items-center gap-3 text-ink/80 transition hover:text-royal dark:text-ice/90 dark:hover:text-cyan"
                >
                  <WhatsAppIcon className="h-5 w-5 shrink-0 text-[#25D366] dark:text-[#25D366]" />
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>

          {/* tabs + form */}
          <div>
            <div
              role="tablist"
              aria-label={t.contact.title}
              className="flex rounded-full bg-ink/5 p-1.5 ring-1 ring-ink/10 dark:bg-white/5 dark:ring-white/10"
            >
              {(["employer", "seeker"] as const).map((k) => (
                <button
                  key={k}
                  type="button"
                  role="tab"
                  aria-selected={tab === k}
                  onClick={() => setTab(k)}
                  className={`min-h-11 flex-1 rounded-full px-3 text-sm font-semibold transition sm:text-base ${
                    tab === k
                      ? "brand-gradient text-white"
                      : "text-ink/60 hover:text-ink dark:text-ice/70 dark:hover:text-white"
                  }`}
                >
                  {k === "employer" ? t.contact.employerTab : t.contact.seekerTab}
                </button>
              ))}
            </div>

            <div className="mt-5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={tab}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                >
                  <EnquiryForm
                    key={tab}
                    kind={tab}
                    quizJson={quizJson}
                    applyJob={applyJob}
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
