"use client";

import { useCallback, useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowUpRight,
  Briefcase,
  Building2,
  Check,
  CheckCircle2,
  Clock,
  Loader2,
  Mail,
  MessageSquare,
  Phone,
  Send,
  UploadCloud,
  User,
  type LucideIcon,
} from "lucide-react";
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

const fieldBase =
  "w-full rounded-xl border bg-white/80 text-sm text-ink shadow-sm transition-all duration-300 placeholder:text-ink/30 hover:border-ink/30 focus:outline-none focus:ring-4 dark:border-white/15 dark:bg-white/5 dark:text-white dark:placeholder:text-ice/40 dark:hover:border-white/30";
const fieldOk =
  "border-ink/15 focus:border-royal focus:bg-white focus:ring-royal/15 dark:focus:border-cyan dark:focus:ring-cyan/20";
const fieldBad =
  "border-red-400/60 bg-red-50/40 focus:border-red-500 focus:ring-red-100 dark:border-red-400/50 dark:bg-red-500/5 dark:focus:ring-red-500/15";
const labelCls =
  "mb-1.5 block text-[13px] font-semibold text-ink/80 dark:text-ice/90";
const errCls = "mt-1.5 text-xs font-medium text-red-600 dark:text-red-300";

function FieldShell({
  label,
  htmlFor,
  required,
  error,
  children,
}: {
  label: string;
  htmlFor: string;
  required?: boolean;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div className="group">
      <label htmlFor={htmlFor} className={labelCls}>
        {label}{" "}
        {required && (
          <span className="text-royal dark:text-cyan" aria-hidden="true">
            *
          </span>
        )}
      </label>
      {children}
      {error && (
        <motion.p
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          className={errCls}
        >
          {error}
        </motion.p>
      )}
    </div>
  );
}

function TextField({
  icon: Icon,
  id,
  name,
  label,
  type = "text",
  required,
  autoComplete,
  error,
  defaultValue,
  inputMode,
}: {
  icon: LucideIcon;
  id: string;
  name: string;
  label: string;
  type?: string;
  required?: boolean;
  autoComplete?: string;
  error?: string;
  defaultValue?: string;
  inputMode?: "text" | "tel" | "email" | "numeric" | "search" | "url";
}) {
  return (
    <FieldShell label={label} htmlFor={id} required={required} error={error}>
      <div className="relative">
        <Icon
          className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/35 transition-colors duration-300 group-focus-within:text-royal dark:text-ice/40 dark:group-focus-within:text-cyan"
          aria-hidden="true"
        />
        <input
          id={id}
          name={name}
          type={type}
          required={required}
          autoComplete={autoComplete}
          defaultValue={defaultValue}
          inputMode={inputMode}
          placeholder={label}
          aria-invalid={error ? true : undefined}
          className={`h-12 pl-11 pr-4 ${fieldBase} ${error ? fieldBad : fieldOk}`}
        />
      </div>
    </FieldShell>
  );
}

function EnquiryForm({ kind, quizJson, applyJob }: EnquiryFormProps) {
  const { t } = useSite();
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [consent, setConsent] = useState(false);
  const [cvName, setCvName] = useState("");
  const [dragOver, setDragOver] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  if (status === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 22 }}
        className="flex min-h-40 flex-col items-center justify-center rounded-2xl border border-emerald-500/40 bg-emerald-50 p-8 text-center dark:bg-emerald-500/10"
      >
        <motion.span
          initial={{ scale: 0, rotate: -30 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 15, delay: 0.1 }}
        >
          <CheckCircle2 className="h-12 w-12 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
        </motion.span>
        <p className="mt-4 text-lg font-semibold text-ink dark:text-white">{t.contact.success}</p>
      </motion.div>
    );
  }

  if (status === "error") {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 22 }}
        className="flex min-h-40 flex-col items-center justify-center rounded-2xl border border-red-400/40 bg-red-50 p-8 text-center dark:bg-red-500/10"
      >
        <p className="text-lg font-semibold text-ink dark:text-white">{t.contact.error}</p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-4 inline-flex min-h-11 items-center rounded-full border border-ink/20 px-5 font-semibold text-ink transition hover:border-royal hover:text-royal dark:border-white/25 dark:text-white dark:hover:border-cyan dark:hover:text-cyan"
        >
          OK
        </button>
      </motion.div>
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

  return (
    <form
      onSubmit={handleSubmit}
      encType="multipart/form-data"
      className="rounded-2xl border border-ink/10 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-royal/30 hover:shadow-xl hover:shadow-royal/15 sm:p-6 dark:border-white/10 dark:bg-white/5 dark:hover:border-cyan/40 dark:hover:shadow-cyan/10"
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
        <TextField
          icon={User}
          id={`${kind}-name`}
          name="name"
          label={t.contact.name}
          required
          autoComplete="name"
          error={errors.name}
        />
        <TextField
          icon={Mail}
          id={`${kind}-email`}
          name="email"
          label={t.contact.email}
          type="email"
          required
          autoComplete="email"
          error={errors.email}
        />
        <TextField
          icon={Phone}
          id={`${kind}-phone`}
          name="phone"
          label={t.contact.phone}
          type="tel"
          autoComplete="tel"
          inputMode="tel"
        />
        {kind === "employer" ? (
          <TextField
            icon={Building2}
            id={`${kind}-company`}
            name="company"
            label={t.contact.company}
            autoComplete="organization"
          />
        ) : (
          <TextField
            icon={Briefcase}
            id={`${kind}-role`}
            name="role"
            label={t.contact.role}
          />
        )}
      </div>

      <div className="mt-4">
        <FieldShell
          label={t.contact.message}
          htmlFor={`${kind}-message`}
          required
          error={errors.message}
        >
          <div className="group relative">
            <MessageSquare
              className="pointer-events-none absolute left-4 top-4 h-4 w-4 text-ink/35 transition-colors duration-300 group-focus-within:text-royal dark:text-ice/40 dark:group-focus-within:text-cyan"
              aria-hidden="true"
            />
            <textarea
              id={`${kind}-message`}
              name="message"
              required
              rows={5}
              defaultValue={
                applyJob ? `Position: ${applyJob}` : undefined
              }
              placeholder={t.contact.message}
              aria-invalid={errors.message ? true : undefined}
              className={`min-h-32 resize-y px-4 pt-4 pb-4 pl-11 ${fieldBase} ${
                errors.message ? fieldBad : fieldOk
              }`}
            />
          </div>
        </FieldShell>
      </div>

      {kind === "seeker" && (
        <div className="mt-4">
          <FieldShell label={t.contact.cv} htmlFor={`${kind}-cv`} error={errors.cv}>
            <input
              ref={fileRef}
              id={`${kind}-cv`}
              name="cv"
              type="file"
              accept=".pdf,.docx"
              className="sr-only"
              onChange={(e) => setCvName(e.target.files?.[0]?.name ?? "")}
            />
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              onDragOver={(e) => {
                e.preventDefault();
                setDragOver(true);
              }}
              onDragLeave={() => setDragOver(false)}
              onDrop={(e) => {
                e.preventDefault();
                setDragOver(false);
                const f = e.dataTransfer.files?.[0];
                if (f && fileRef.current) {
                  const dt = new DataTransfer();
                  dt.items.add(f);
                  fileRef.current.files = dt.files;
                  setCvName(f.name);
                }
              }}
              className={`flex min-h-14 w-full items-center gap-3 rounded-xl border-2 border-dashed px-4 py-3 text-left text-sm transition-all duration-300 ${
                dragOver
                  ? "scale-[1.01] border-royal bg-royal/10 text-royal dark:border-cyan dark:bg-cyan/10 dark:text-cyan"
                  : errors.cv
                    ? "border-red-400/60 bg-red-50/40 text-red-600 dark:border-red-400/50 dark:bg-red-500/5 dark:text-red-300"
                    : "border-ink/20 bg-white/60 text-ink/70 hover:border-royal/50 hover:bg-royal/5 dark:border-white/20 dark:bg-white/5 dark:text-ice/70 dark:hover:border-cyan/50 dark:hover:bg-cyan/10"
              }`}
            >
              <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-colors ${
                  dragOver
                    ? "bg-royal text-white dark:bg-cyan dark:text-midnight"
                    : "bg-royal/10 text-royal dark:bg-cyan/15 dark:text-cyan"
                }`}
              >
                <UploadCloud className="h-4.5 w-4.5" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block truncate font-medium">
                  {cvName || t.contact.cv}
                </span>
                {!cvName && (
                  <span className="block text-xs text-ink/45 dark:text-ice/50">
                    PDF or DOCX · max 4 MB
                  </span>
                )}
              </span>
            </button>
          </FieldShell>
        </div>
      )}

      <div className="mt-5">
        <button
          type="button"
          role="checkbox"
          aria-checked={consent}
          onClick={() => setConsent((v) => !v)}
          className="flex w-full items-start gap-3 text-left text-sm text-ink/80 transition-colors hover:text-ink dark:text-ice/80 dark:hover:text-white sm:w-auto"
        >
          <span
            className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 transition-all duration-200 ${
              consent
                ? "border-royal bg-royal dark:border-cyan dark:bg-cyan"
                : "border-ink/30 bg-white dark:border-white/30 dark:bg-white/5"
            }`}
          >
            <AnimatePresence>
              {consent && (
                <motion.span
                  initial={{ scale: 0, rotate: -45 }}
                  animate={{ scale: 1, rotate: 0 }}
                  exit={{ scale: 0 }}
                  transition={{ type: "spring", stiffness: 500, damping: 22 }}
                >
                  <Check className="h-3.5 w-3.5 text-white dark:text-midnight" strokeWidth={3} aria-hidden="true" />
                </motion.span>
              )}
            </AnimatePresence>
          </span>
          <span>{t.contact.consent}</span>
        </button>
        <input type="hidden" name="consent" value={consent ? "on" : ""} />
        {errors.consent && (
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className={errCls}>
            {errors.consent}
          </motion.p>
        )}
      </div>

      <button
        type="submit"
        disabled={status === "sending" || !consent}
        className="group relative mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 overflow-hidden rounded-full brand-gradient px-6 font-semibold text-white shadow-lg shadow-royal/30 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-royal/40 active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0 sm:w-auto"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
        />
        {status === "sending" ? (
          <Loader2 className="h-4.5 w-4.5 animate-spin" aria-hidden="true" />
        ) : (
          <Send className="h-4.5 w-4.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
        )}
        {status === "sending"
          ? t.contact.sending
          : kind === "employer"
            ? t.contact.submitEmployer
            : t.contact.submitSeeker}
      </button>
    </form>
  );
}

function ChannelLink({
  href,
  label,
  value,
  icon,
  chipCls,
  external,
}: {
  href: string;
  label: string;
  value: string;
  icon: ReactNode;
  chipCls: string;
  external?: boolean;
}) {
  return (
    <li>
      <a
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        className="group flex min-h-16 items-center gap-4 rounded-2xl border border-transparent p-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-royal/30 hover:bg-white hover:shadow-lg hover:shadow-royal/20 dark:hover:border-cyan/40 dark:hover:bg-white/5 dark:hover:shadow-cyan/10"
      >
        <span
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110 ${chipCls}`}
        >
          {icon}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-[11px] font-bold uppercase tracking-[0.14em] text-ink/45 dark:text-ice/50">
            {label}
          </span>
          <span className="block truncate text-sm font-semibold text-ink dark:text-white">
            {value}
          </span>
        </span>
        <ArrowUpRight
          className="h-4 w-4 shrink-0 text-ink/25 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-royal dark:text-ice/40 dark:group-hover:text-cyan"
          aria-hidden="true"
        />
      </a>
    </li>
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

        {/* unified contact card — channels + form */}
        <div className="mx-auto mt-8 max-w-6xl overflow-hidden rounded-[2rem] border border-ink/10 bg-white shadow-xl shadow-royal/10 ring-1 ring-ink/5 dark:border-white/10 dark:bg-white/5 dark:shadow-black/40 dark:ring-white/10">
          <div className="grid lg:grid-cols-[minmax(300px,360px)_1fr]">
            {/* direct channels — every tile is a clickable action */}
            <div className="relative overflow-hidden bg-gradient-to-br from-[#EAF4FF] via-[#F6FAFF] to-white p-6 sm:p-8 dark:from-cyan/10 dark:via-transparent dark:to-transparent">
              <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#0866E8]/15 blur-3xl dark:bg-cyan/15" />
              <div aria-hidden="true" className="pointer-events-none absolute -bottom-20 -left-10 h-48 w-48 rounded-full bg-[#02ABF9]/15 blur-3xl dark:bg-royal/20" />

              <h3 className="font-heading relative text-lg font-bold text-ink dark:text-white">
                {t.contact.directTitle}
              </h3>
              <p className="relative mt-1.5 text-sm leading-relaxed text-ink/60 dark:text-ice/60">
                {t.contact.directSubtitle}
              </p>

              <ul className="relative mt-6 space-y-2.5">
                <ChannelLink
                  href={`mailto:${site.contact.email}`}
                  label={t.contact.channelEmail}
                  value={site.contact.email}
                  chipCls="bg-royal/10 text-royal dark:bg-cyan/15 dark:text-cyan"
                  icon={<Mail className="h-5 w-5" aria-hidden="true" />}
                />
                <ChannelLink
                  href={site.contact.phoneHref}
                  label={t.contact.channelCall}
                  value={site.contact.phone}
                  chipCls="bg-[#0866E8]/10 text-[#0866E8] dark:bg-cyan/15 dark:text-cyan"
                  icon={<Phone className="h-5 w-5" aria-hidden="true" />}
                />
                <ChannelLink
                  href={waUrl}
                  label={t.contact.channelWhatsapp}
                  value="WhatsApp"
                  external
                  chipCls="bg-[#25D366]/15 text-[#128C4B] dark:bg-[#25D366]/15 dark:text-[#4ADE80]"
                  icon={<WhatsAppIcon className="h-5 w-5" />}
                />
              </ul>

              <div className="relative mt-6 flex items-center gap-2.5 rounded-xl bg-white/70 px-4 py-3 text-xs font-medium text-ink/60 ring-1 ring-ink/10 backdrop-blur dark:bg-white/5 dark:text-ice/60 dark:ring-white/10">
                <Clock className="h-4 w-4 shrink-0 text-royal dark:text-cyan" aria-hidden="true" />
                {t.contact.responseTime}
              </div>
            </div>

            {/* tabs + form */}
            <div className="border-t border-ink/10 p-5 sm:p-8 lg:border-l lg:border-t-0 dark:border-white/10">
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
                  className={`relative min-h-11 flex-1 overflow-hidden rounded-full px-3 text-sm font-semibold transition-colors duration-300 sm:text-base ${
                    tab === k
                      ? "text-white"
                      : "text-ink/60 hover:text-ink dark:text-ice/70 dark:hover:text-white"
                  }`}
                >
                  {tab === k && (
                    <motion.span
                      layoutId="contact-tab-pill"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      className="brand-gradient absolute inset-0 rounded-full"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">
                    {k === "employer" ? t.contact.employerTab : t.contact.seekerTab}
                  </span>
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
      </div>
    </section>
  );
}
