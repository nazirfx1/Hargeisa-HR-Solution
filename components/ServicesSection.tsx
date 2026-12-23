"use client";

import { useState } from "react";
import {
  Users,
  Briefcase,
  Compass,
  Calculator,
  GraduationCap,
  TrendingUp,
  ShieldCheck,
  Handshake,
  ChevronDown,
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

// Short generic descriptions per service id (TODO: replace with approved copy).
const DESCRIPTIONS: Record<string, string> = {
  recruitment:
    "We find, screen and present qualified candidates for your open roles — so your team can focus on interviewing the best fit.",
  "executive-search":
    "Discreet, targeted search for senior and leadership positions, backed by deep local market knowledge.",
  "hr-consulting":
    "Practical HR advice for growing organisations — from structure and policies to workforce planning.",
  "payroll-admin":
    "Accurate, on-time payroll processing and day-to-day HR administration, handled with care.",
  training:
    "Customised training and development programmes that build skills your team actually uses.",
  performance:
    "Performance frameworks, reviews and feedback systems that help people and teams improve.",
  "policy-compliance":
    "Clear HR policies and compliance guidance aligned with local labour practices.",
  outsourcing:
    "Flexible HR outsourcing so you get expert support without building an in-house department.",
};

export default function ServicesSection() {
  const { t } = useSite();
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <section id="services" className="relative bg-ice dark:bg-navy/40">
      {/* decorative double wave divider (blends from the previous light section) */}
      <svg
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
        className="block h-10 w-full text-royal/40 sm:h-14 dark:text-ice/10"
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

      <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-heading text-3xl font-bold text-ink sm:text-4xl dark:text-white">
            {t.services.title}
          </h2>
          <p className="mt-4 text-lg text-ink/70 dark:text-ice/80">
            {t.services.subtitle}
          </p>
        </div>

        <ul className="mt-12 space-y-4">
          {site.services.map((service) => {
            const Icon = ICONS[service.icon] ?? Briefcase;
            const open = openId === service.id;
            return (
              <li
                key={service.id}
                className="overflow-hidden rounded-xl border border-ink/10 bg-white card-shadow dark:border-white/10 dark:bg-midnight/40"
              >
                <button
                  type="button"
                  onClick={() => setOpenId(open ? null : service.id)}
                  aria-expanded={open}
                  aria-controls={`service-panel-${service.id}`}
                  className="flex min-h-[56px] w-full items-center gap-4 px-5 py-4 text-left"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-royal/10 text-royal dark:text-cyan">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="flex-1">
                    <span className="block font-heading text-base font-semibold text-ink dark:text-white">
                      {service.title}
                    </span>
                    <span className="mt-0.5 inline-block rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-medium text-amber-800 dark:bg-amber-400/10 dark:text-amber-300">
                      {service.status}
                    </span>
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-ink/50 transition-transform duration-300 dark:text-ice/60 ${
                      open ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>
                <div
                  id={`service-panel-${service.id}`}
                  role="region"
                  className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                    open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-5 pb-5 pl-[76px]">
                      <p className="text-sm leading-relaxed text-ink/75 dark:text-ice/80">
                        {DESCRIPTIONS[service.id] ??
                          "We provide tailored HR support for your organisation."}
                      </p>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
