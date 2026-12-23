"use client";

import { useEffect, useRef } from "react";
import {
  TowerControl,
  Landmark,
  HeartHandshake,
  HeartPulse,
  GraduationCap,
  Truck,
  HardHat,
  BedDouble,
  type LucideIcon,
} from "lucide-react";
import { site } from "@/content/site";
import { useSite } from "@/components/providers";

// One icon per industry (by index) + a short generic line.
const INDUSTRY_META: { icon: LucideIcon; line: string }[] = [
  { icon: TowerControl, line: "Connecting telecom teams across every network." },
  { icon: Landmark, line: "Banking and finance talent you can trust." },
  { icon: HeartHandshake, line: "People-powered support for NGOs and aid work." },
  { icon: HeartPulse, line: "Compassionate, capable healthcare staffing." },
  { icon: GraduationCap, line: "Educators and administrators for learning institutions." },
  { icon: Truck, line: "Logistics and supply-chain professionals." },
  { icon: HardHat, line: "Skilled trades and site leadership for construction." },
  { icon: BedDouble, line: "Hospitality and customer-facing talent." },
];

const FALLBACK = { icon: GraduationCap, line: "Tailored HR support for your sector." };

export default function IndustriesSection() {
  const { t } = useSite();
  const listRef = useRef<HTMLUListElement>(null);
  const pausedRef = useRef(false);
  const resumeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Auto-advance the mobile carousel one card per second; pauses on manual
  // interaction and resumes after a short idle period. The list renders two
  // identical copies; scrollLeft is normalized by one copy-width so the loop
  // wraps seamlessly instead of jumping back to the start.
  useEffect(() => {
    const el = listRef.current;
    if (!el) return;

    const mq = window.matchMedia("(max-width: 639px)");
    const count = site.industries.length;

    // Width of one full set of cards (first card of copy 2 minus copy 1).
    const period = () => {
      const lis = el.querySelectorAll<HTMLElement>("li");
      if (lis.length < count * 2) return 0;
      return lis[count].offsetLeft - lis[0].offsetLeft;
    };

    const normalize = () => {
      const p = period();
      if (p > 0 && el.scrollLeft >= p) {
        el.scrollTo({ left: el.scrollLeft - p, behavior: "auto" });
      }
    };

    const pause = () => {
      pausedRef.current = true;
      if (resumeTimer.current) clearTimeout(resumeTimer.current);
      resumeTimer.current = setTimeout(() => {
        pausedRef.current = false;
      }, 3000);
    };

    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        normalize();
      });
    };

    const step = () => {
      if (!mq.matches || pausedRef.current || document.hidden) return;
      normalize();
      const max = el.scrollWidth - el.clientWidth;
      if (max <= 0) return;
      const next = el.scrollLeft + el.clientWidth * 0.75;
      el.scrollTo({
        left: next,
        behavior: "smooth",
      });
    };

    const timer = setInterval(step, 1000);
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
    <section id="industries" className="bg-white dark:bg-transparent">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-heading text-3xl font-bold text-ink sm:text-4xl dark:text-white">
            {t.industries.title}
          </h2>
          <p className="mt-4 text-lg text-ink/70 dark:text-ice/80">
            {t.industries.subtitle}
          </p>
        </div>

        <div className="relative mt-12">
          <ul
            ref={listRef}
            className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:grid sm:grid-cols-2 sm:overflow-visible sm:pb-0 lg:grid-cols-4"
          >
          {[0, 1].map((copy) =>
            site.industries.map((industry, i) => {
              const meta = INDUSTRY_META[i] ?? FALLBACK;
              const Icon = meta.icon;
              return (
                <li
                  key={`${copy}-${industry}`}
                  aria-hidden={copy === 1 || undefined}
                  className={`w-[70%] shrink-0 snap-start rounded-2xl border border-ink/10 bg-ice p-6 card-shadow transition hover:border-royal/40 hover:-translate-y-0.5 sm:w-auto ${
                    copy === 1 ? "sm:hidden" : ""
                  }`}
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-royal/10 text-royal dark:text-cyan">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-heading mt-4 text-base font-semibold text-ink dark:text-white">
                    {industry}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/70 dark:text-ice/75">
                    {meta.line}
                  </p>
                </li>
              );
            }),
          )}
          </ul>
          {/* scroll hint fade — mobile only */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-white to-transparent sm:hidden"
          />
        </div>
      </div>
    </section>
  );
}
