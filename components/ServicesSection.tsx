"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  Users,
  Briefcase,
  Compass,
  Calculator,
  GraduationCap,
  TrendingUp,
  ShieldCheck,
  Handshake,
  ChevronRight,
  CheckCircle2,
  ChevronLeft,
  MessageSquareText,
  type LucideIcon,
} from "lucide-react";
import { site } from "@/content/site";
import { useSite } from "@/components/providers";

const ICONS: Record<string, LucideIcon> = {
  Users,
  Briefcase,
  Compass,
  Calculator,
  GraduationCap,
  TrendingUp,
  ShieldCheck,
  Handshake,
};

// Per-service copy (TODO: replace with client-approved content).
interface ServiceDetail {
  description: string;
  points: string[];
}

const DETAILS: Record<string, ServiceDetail> = {
  recruitment: {
    description:
      "We find, screen and present qualified candidates for your open roles — so your team can focus on interviewing the best fit.",
    points: [
      "Role profiling and job description support",
      "Sourced, screened and shortlisted candidates",
      "Reference and qualification checks",
      "Interview coordination and feedback summaries",
    ],
  },
  "executive-search": {
    description:
      "Discreet, targeted search for senior and leadership positions, backed by deep local market knowledge.",
    points: [
      "Leadership competency mapping",
      "Confidential headhunting approach",
      "Market mapping and talent pipeline",
      "Offer negotiation support",
    ],
  },
  "hr-consulting": {
    description:
      "Practical HR advice for growing organisations — from structure and policies to workforce planning.",
    points: [
      "HR audits and needs assessment",
      "Organisation design and reporting lines",
      "Workforce planning",
      "HR strategy workshops",
    ],
  },
  "payroll-admin": {
    description:
      "Accurate, on-time payroll processing and day-to-day HR administration, handled with care.",
    points: [
      "Monthly payroll processing",
      "Leave and attendance administration",
      "Employee records management",
      "Statutory deduction guidance",
    ],
  },
  training: {
    description:
      "Customised training and development programmes that build skills your team actually uses.",
    points: [
      "Needs analysis and training plans",
      "Workshops and seminars",
      "On-the-job coaching support",
      "Training reports and follow-up",
    ],
  },
  performance: {
    description:
      "Performance frameworks, reviews and feedback systems that help people and teams improve.",
    points: [
      "Performance appraisal design",
      "Goal setting (KPIs / OKRs)",
      "Review cycle facilitation",
      "Feedback and improvement plans",
    ],
  },
  "policy-compliance": {
    description:
      "Clear HR policies and compliance guidance aligned with local labour practices.",
    points: [
      "Employee handbook drafting",
      "Policy review and updates",
      "Labour compliance checks",
      "Dispute resolution guidance",
    ],
  },
  outsourcing: {
    description:
      "Flexible HR outsourcing so you get expert support without building an in-house department.",
    points: [
      "Dedicated HR support retainer",
      "Recruitment process outsourcing",
      "HR administration outsourcing",
      "Scalable as you grow",
    ],
  },
};

const FALLBACK: ServiceDetail = {
  description: "We provide tailored HR support for your organisation.",
  points: ["Tailored service scope", "Dedicated point of contact"],
};

const SLIDE_MS = 1200;

export default function ServicesSection() {
  const { t, lang } = useSite();
  const [activeIndex, setActiveIndex] = useState(0);
  const active = site.services[activeIndex] ?? site.services[0];
  const detail = DETAILS[active.id] ?? FALLBACK;
  const ActiveIcon = ICONS[active.icon] ?? Briefcase;

  // --- Mobile carousel ---
  const carouselRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(false);
  const resumeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const activeIndexRef = useRef(0);

  useEffect(() => {
    activeIndexRef.current = activeIndex;
  }, [activeIndex]);

  const prefersReduced = () =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Pause auto-slide for a short idle period (interaction).
  const pauseAuto = useCallback(() => {
    pausedRef.current = true;
    if (resumeTimer.current) clearTimeout(resumeTimer.current);
    resumeTimer.current = setTimeout(() => {
      pausedRef.current = false;
    }, 3500);
  }, []);

  // Hold pause while hovering; release on leave.
  const holdAuto = useCallback(() => {
    pausedRef.current = true;
    if (resumeTimer.current) clearTimeout(resumeTimer.current);
  }, []);
  const releaseAuto = useCallback(() => {
    pausedRef.current = false;
  }, []);

  const slideTo = (index: number, smooth = true) => {
    const el = carouselRef.current;
    if (!el) return;
    const slides = el.querySelectorAll<HTMLElement>("[data-service-slide]");
    const slide = slides[index];
    if (!slide) return;
    const left =
      slide.offsetLeft - (el.clientWidth - slide.offsetWidth) / 2;
    el.scrollTo({ left: Math.max(0, left), behavior: smooth ? "smooth" : "auto" });
  };

  // Auto-advance + scroll-sync + pause-on-interaction (mobile only)
  useEffect(() => {
    const el = carouselRef.current;
    if (!el) return;

    const mq = window.matchMedia("(max-width: 1023.98px)");

    const syncIndex = () => {
      if (!mq.matches) return;
      const center = el.scrollLeft + el.clientWidth / 2;
      let best = 0;
      let bestDist = Infinity;
      el.querySelectorAll<HTMLElement>("[data-service-slide]").forEach(
        (slide, i) => {
          const c = slide.offsetLeft + slide.offsetWidth / 2;
          const d = Math.abs(c - center);
          if (d < bestDist) {
            bestDist = d;
            best = i;
          }
        },
      );
      setActiveIndex((prev) => (prev === best ? prev : best));
    };

    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        syncIndex();
      });
    };

    const step = () => {
      if (!mq.matches || pausedRef.current || document.hidden || prefersReduced())
        return;
      const count = site.services.length;
      const next = (activeIndexRef.current + 1) % count;
      slideTo(next);
    };

    const timer = setInterval(step, SLIDE_MS);
    el.addEventListener("scroll", onScroll, { passive: true });
    el.addEventListener("pointerdown", pauseAuto);
    el.addEventListener("touchmove", pauseAuto, { passive: true });
    el.addEventListener("wheel", pauseAuto, { passive: true });
    el.addEventListener("mouseenter", holdAuto);
    el.addEventListener("mouseleave", releaseAuto);

    return () => {
      clearInterval(timer);
      if (raf) cancelAnimationFrame(raf);
      if (resumeTimer.current) clearTimeout(resumeTimer.current);
      el.removeEventListener("scroll", onScroll);
      el.removeEventListener("pointerdown", pauseAuto);
      el.removeEventListener("touchmove", pauseAuto);
      el.removeEventListener("wheel", pauseAuto);
      el.removeEventListener("mouseenter", holdAuto);
      el.removeEventListener("mouseleave", releaseAuto);
    };
  }, [pauseAuto, holdAuto, releaseAuto]);

  const goPrev = () => {
    pauseAuto();
    slideTo((activeIndex - 1 + site.services.length) % site.services.length);
  };
  const goNext = () => {
    pauseAuto();
    slideTo((activeIndex + 1) % site.services.length);
  };

  return (
    <section id="services" className="relative overflow-x-clip bg-ice">
      {/* decorative double wave divider */}
      <svg
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
        className="block h-10 w-full text-royal/40 sm:h-14"
        aria-hidden="true"
      >
        <path
          className="wave-path"
          d="M0 40 Q 180 10 360 40 T 720 40 T 1080 40 T 1440 40"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          pathLength={1}
        />
        <path
          className="wave-path"
          d="M0 55 Q 180 25 360 55 T 720 55 T 1080 55 T 1440 55"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.5"
          pathLength={1}
        />
      </svg>

      <div className="mx-auto max-w-7xl px-4 pb-16 pt-8 sm:px-6 lg:px-8 lg:pb-24 lg:pt-12">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-heading text-3xl font-bold text-ink sm:text-4xl">
            {t.services.title}
          </h2>
          <p className="mt-4 text-lg text-ink/70">{t.services.subtitle}</p>
        </div>

        {/* ============ MOBILE: dedicated card carousel ============ */}
        <div className="relative mt-10 lg:hidden">
          <div
            ref={carouselRef}
            className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {site.services.map((service, i) => {
              const Icon = ICONS[service.icon] ?? Briefcase;
              const d = DETAILS[service.id] ?? FALLBACK;
              const isActive = i === activeIndex;
              return (
                <article
                  key={service.id}
                  data-service-slide
                  className={`flex w-[86%] shrink-0 snap-center flex-col rounded-3xl border bg-white p-6 card-shadow-lg transition-all duration-500 ease-out sm:w-[70%] ${
                    isActive
                      ? "scale-100 border-royal/30 opacity-100"
                      : "scale-[0.96] border-ink/10 opacity-80"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-royal/10 text-royal">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                  </div>
                  <h3 className="font-heading mt-4 text-lg font-bold text-ink">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/70">
                    {d.description}
                  </p>
                  <ul className="mt-4 grid flex-1 content-start gap-2">
                    {d.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2 text-[13px] leading-snug text-ink/75"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-bright"
                          aria-hidden="true"
                        />
                        {point}
                      </li>
                    ))}
                  </ul>
                  <a
                    href="#contact"
                    className="mt-5 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-royal px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-royal/25 transition hover:bg-bright"
                  >
                    <MessageSquareText className="h-4 w-4" aria-hidden="true" />
                    {lang === "en" ? "Discuss this service" : "La hadal Adeeggan"}
                  </a>
                </article>
              );
            })}
          </div>

          {/* edge fades */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-ice to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-ice to-transparent"
          />

          {/* prev / next arrows */}
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous service"
            className="absolute -left-1 top-1/2 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-ink/10 bg-white text-ink shadow-md transition hover:border-royal hover:text-royal sm:flex"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next service"
            className="absolute -right-1 top-1/2 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-ink/10 bg-white text-ink shadow-md transition hover:border-royal hover:text-royal sm:flex"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>

          {/* dots */}
          <div
            className="mt-5 flex items-center justify-center gap-2"
            role="tablist"
            aria-label={t.services.title}
          >
            {site.services.map((service, i) => (
              <button
                key={service.id}
                type="button"
                role="tab"
                aria-selected={i === activeIndex}
                aria-label={service.title}
                onClick={() => {
                  pauseAuto();
                  slideTo(i);
                }}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  i === activeIndex
                    ? "w-7 bg-royal"
                    : "w-2.5 bg-ink/20 hover:bg-royal/50"
                }`}
              />
            ))}
          </div>
        </div>

        {/* ============ DESKTOP: sidebar + detail panel ============ */}
        <div className="mt-12 hidden gap-8 lg:grid lg:grid-cols-[300px_minmax(0,1fr)]">
          <div
            role="tablist"
            aria-label={t.services.title}
            aria-orientation="vertical"
            className="flex flex-col gap-2"
          >
            {site.services.map((service, i) => {
              const Icon = ICONS[service.icon] ?? Briefcase;
              const isActive = i === activeIndex;
              return (
                <button
                  key={service.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls="service-detail-panel"
                  onClick={() => setActiveIndex(i)}
                  className={`group flex min-h-[52px] w-full items-center gap-3 rounded-2xl border px-4 py-3 text-left transition ${
                    isActive
                      ? "border-royal/30 bg-white card-shadow-lg"
                      : "border-ink/10 bg-white/60 hover:border-royal/30 hover:bg-white"
                  }`}
                >
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition ${
                      isActive
                        ? "bg-royal text-white"
                        : "bg-royal/10 text-royal group-hover:bg-royal/20"
                    }`}
                  >
                    <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate font-heading text-sm font-semibold text-ink">
                      {service.title}
                    </span>
                  </span>
                  <ChevronRight
                    className={`ml-auto h-4 w-4 shrink-0 text-royal transition-all ${
                      isActive
                        ? "translate-x-0 opacity-100"
                        : "-translate-x-1 opacity-0 group-hover:opacity-100"
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          {/* Detail panel */}
          <div
            id="service-detail-panel"
            role="tabpanel"
            className="min-w-0 rounded-2xl border border-ink/10 bg-white p-5 card-shadow-lg sm:p-8"
          >
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex items-center gap-4">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-royal/10 text-royal">
                  <ActiveIcon className="h-7 w-7" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-heading text-xl font-bold text-ink sm:text-2xl">
                    {active.title}
                  </h3>
                </div>
              </div>
              <a
                href="#contact"
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-royal px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-royal/25 transition hover:bg-bright"
              >
                <MessageSquareText className="h-4 w-4" aria-hidden="true" />
                {lang === "en" ? "Discuss this service" : "La hadal Adeeggan"}
              </a>
            </div>

            <p className="mt-6 max-w-3xl break-words text-base leading-relaxed text-ink/75">
              {detail.description}
            </p>

            <h4 className="font-heading mt-8 text-sm font-semibold uppercase tracking-wider text-royal">
              {lang === "en" ? "What's included" : "Waa ku jira"}
            </h4>
            <ul className="mt-4 grid min-w-0 gap-3 sm:grid-cols-2">
              {detail.points.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-bright"
                    aria-hidden="true"
                  />
                  <span className="min-w-0 break-words text-sm leading-relaxed text-ink/80">
                    {point}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
