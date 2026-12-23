"use client";

import { useEffect, useRef, useState } from "react";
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

export default function ServicesSection() {
  const { t, lang } = useSite();
  const [activeId, setActiveId] = useState<string>(
    site.services[0]?.id ?? "",
  );
  const active =
    site.services.find((s) => s.id === activeId) ?? site.services[0];
  const detail = DETAILS[active.id] ?? FALLBACK;
  const ActiveIcon = ICONS[active.icon] ?? Briefcase;
  const mobileTabsRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(false);
  const resumeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Keep the active pill centered in the mobile scroller.
  useEffect(() => {
    const el = mobileTabsRef.current?.querySelector<HTMLElement>(
      `[data-service-tab="${activeId}"]`,
    );
    el?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
      inline: "center",
      block: "nearest",
    });
  }, [activeId]);

  // Auto-scroll the mobile tab strip (like the industries carousel) and keep
  // the centered tab selected, so its detail card is the one displayed.
  // Pauses on interaction; desktop sidebar is unaffected.
  useEffect(() => {
    const el = mobileTabsRef.current;
    if (!el) return;

    const mq = window.matchMedia("(max-width: 1023.98px)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    const pause = () => {
      pausedRef.current = true;
      if (resumeTimer.current) clearTimeout(resumeTimer.current);
      resumeTimer.current = setTimeout(() => {
        pausedRef.current = false;
      }, 3000);
    };

    // Select the tab nearest the horizontal center of the scroller.
    const syncActive = () => {
      if (!mq.matches) return;
      const center = el.scrollLeft + el.clientWidth / 2;
      let bestId: string | null = null;
      let bestDist = Infinity;
      el.querySelectorAll<HTMLElement>("[data-service-tab]").forEach((tab) => {
        const tabCenter = tab.offsetLeft + tab.offsetWidth / 2;
        const dist = Math.abs(tabCenter - center);
        if (dist < bestDist) {
          bestDist = dist;
          bestId = tab.dataset.serviceTab ?? null;
        }
      });
      if (bestId) {
        const id: string = bestId;
        setActiveId((prev) => (prev === id ? prev : id));
      }
    };

    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        syncActive();
      });
    };

    const step = () => {
      if (!mq.matches || pausedRef.current || document.hidden || reduced.matches)
        return;
      const max = el.scrollWidth - el.clientWidth;
      if (max <= 0) return;
      const next = el.scrollLeft + el.clientWidth * 0.6;
      el.scrollTo({
        left: next >= max - 8 ? 0 : next,
        behavior: "smooth",
      });
    };

    const timer = setInterval(step, 2500);
    el.addEventListener("scroll", onScroll, { passive: true });
    el.addEventListener("pointerdown", pause);
    el.addEventListener("touchmove", pause, { passive: true });
    el.addEventListener("wheel", pause, { passive: true });

    return () => {
      clearInterval(timer);
      if (raf) cancelAnimationFrame(raf);
      if (resumeTimer.current) clearTimeout(resumeTimer.current);
      el.removeEventListener("scroll", onScroll);
      el.removeEventListener("pointerdown", pause);
      el.removeEventListener("touchmove", pause);
      el.removeEventListener("wheel", pause);
    };
  }, []);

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

        <div className="mt-12 grid min-w-0 gap-6 lg:grid-cols-[300px_minmax(0,1fr)] lg:gap-8">
          {/* Mobile: modern pill scroller with edge fade */}
          <div className="relative lg:hidden">
            <div
              ref={mobileTabsRef}
              role="tablist"
              aria-label={t.services.title}
              className="flex snap-x snap-mandatory gap-2 overflow-x-auto scroll-smooth pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {site.services.map((service) => {
                const Icon = ICONS[service.icon] ?? Briefcase;
                const isActive = service.id === activeId;
                return (
                  <button
                    key={service.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-controls="service-detail-panel"
                    data-service-tab={service.id}
                    onClick={() => setActiveId(service.id)}
                    className={`flex min-h-[44px] shrink-0 snap-center items-center gap-2 whitespace-nowrap rounded-full border px-4 py-2.5 text-sm font-semibold transition ${
                      isActive
                        ? "brand-gradient border-transparent text-white shadow-lg shadow-royal/25"
                        : "border-ink/10 bg-white text-ink/75 hover:border-royal/40 hover:text-royal"
                    }`}
                  >
                    <Icon
                      className={`h-4 w-4 ${isActive ? "text-white" : "text-royal"}`}
                      aria-hidden="true"
                    />
                    {service.title}
                  </button>
                );
              })}
            </div>
            {/* scroll hint fade */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-ice to-transparent"
            />
          </div>

          {/* Desktop: vertical sidebar */}
          <div
            role="tablist"
            aria-label={t.services.title}
            aria-orientation="vertical"
            className="hidden lg:flex lg:flex-col lg:gap-2"
          >
            {site.services.map((service) => {
              const Icon = ICONS[service.icon] ?? Briefcase;
              const isActive = service.id === activeId;
              return (
                <button
                  key={service.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls="service-detail-panel"
                  onClick={() => setActiveId(service.id)}
                  className={`group flex min-h-[52px] w-full items-center gap-3 rounded-xl border px-4 py-3 text-left transition ${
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
                    {isActive && (
                      <span className="mt-0.5 inline-block rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-medium text-amber-800">
                        {service.status}
                      </span>
                    )}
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
                  <span className="mt-1 inline-block rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-medium text-amber-800">
                    {active.status}
                  </span>
                </div>
              </div>
              <a
                href="#contact"
                className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-royal px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-royal/25 transition hover:bg-bright"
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
