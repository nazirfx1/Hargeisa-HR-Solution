"use client";

import Image from "next/image";
import { useEffect, useRef, useSyncExternalStore } from "react";
import { Award, HeartHandshake, MapPin, ShieldCheck, Sparkles, Target } from "lucide-react";
import { site } from "@/content/site";
import { useSite } from "@/components/providers";

const desktopSubscribe = (cb: () => void) => {
  const mq = window.matchMedia("(min-width: 1024px)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};
const desktopSnapshot = () =>
  window.matchMedia("(min-width: 1024px)").matches;

const VALUE_ICONS = [ShieldCheck, Award, HeartHandshake];

/* ================= Mobile About (< lg) ================= */

function MobileAbout() {
  const { t } = useSite();
  const { about } = site;
  const sectionRef = useRef<HTMLElement>(null);

  // One-shot reveal for each .reveal-once block.
  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 },
    );
    root
      .querySelectorAll(".reveal-once")
      .forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section id="about" className="bg-ice" ref={sectionRef}>
      <div className="mx-auto max-w-7xl px-4 pb-14 pt-12 sm:px-6">
        {/* Header */}
        <div className="reveal-once">
          <span className="inline-flex items-center gap-2 rounded-full border border-royal/20 bg-white px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-widest text-royal card-shadow">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            {t.about.storyTitle}
          </span>
          <h2 className="font-heading mt-4 text-4xl font-extrabold tracking-tight text-ink">
            {t.about.title}
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-ink/70">
            {about.story}
          </p>
        </div>

        {/* Photo card with floating stat chip */}
        <div className="reveal-once relative mt-8">
          <div className="overflow-hidden rounded-[1.75rem] border border-ink/10 shadow-2xl shadow-navy/15">
            <Image
              src="/images/about-v2.webp"
              alt="Hargeisa city skyline or professional team meeting"
              width={1200}
              height={800}
              className="h-52 w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-4 inset-x-4 flex items-center justify-between gap-3 rounded-2xl border border-white/50 bg-white/90 px-4 py-3 shadow-lg backdrop-blur-md">
            <span className="flex min-w-0 items-center gap-2 text-xs font-semibold text-ink">
              <MapPin className="h-4 w-4 shrink-0 text-royal" aria-hidden="true" />
              <span className="truncate">{site.headquarters}</span>
            </span>
            <span className="shrink-0 rounded-full bg-royal/10 px-2.5 py-1 text-[11px] font-bold text-royal">
              Est. {site.founded}
            </span>
          </div>
        </div>

        {/* Mission */}
        <div className="reveal-once brand-gradient mt-12 rounded-[1.75rem] p-6 text-white shadow-xl shadow-royal/25">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15">
              <Target className="h-5 w-5" aria-hidden="true" />
            </span>
            <h3 className="font-heading text-lg font-bold">{t.about.missionTitle}</h3>
          </div>
          <p className="mt-3 text-[15px] leading-relaxed text-white/90">
            {about.mission}
          </p>
        </div>

        {/* Values — horizontal snap scroll */}
        <div className="reveal-once mt-10">
          <h3 className="font-heading text-xl font-bold text-ink">
            {t.about.valuesTitle}
          </h3>
          <ul className="mt-4 flex snap-x snap-mandatory gap-3 overflow-x-auto pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {about.values.map((value, i) => {
              const Icon = VALUE_ICONS[i] ?? ShieldCheck;
              return (
                <li
                  key={value.title}
                  className="w-[190px] shrink-0 snap-start rounded-2xl border border-ink/10 bg-white p-5 card-shadow"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-royal/10 text-royal">
                      <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                    </span>
                    <span className="font-heading text-sm font-extrabold text-ink/15">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h4 className="font-heading mt-3 text-base font-bold text-ink">
                    {value.title}
                  </h4>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-ink/65">
                    {value.description}
                  </p>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ================= Desktop About (lg+) — unchanged ================= */

export default function AboutSection() {
  const isDesktop = useSyncExternalStore(
    desktopSubscribe,
    desktopSnapshot,
    () => true,
  );
  const { t } = useSite();
  const { about } = site;

  if (!isDesktop) return <MobileAbout />;

  return (
    <section id="about" className="bg-ice dark:bg-navy/20">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="reveal-img overflow-hidden rounded-2xl shadow-xl">
            <Image
              src="/images/about-v2.webp"
              alt="Hargeisa city skyline or professional team meeting"
              width={1200}
              height={800}
              className="h-full w-full object-cover"
            />
          </div>

          <div>
            <h2 className="font-heading text-3xl font-bold text-ink sm:text-4xl dark:text-white">
              {t.about.title}
            </h2>

            <h3 className="font-heading mt-8 text-lg font-semibold text-ink dark:text-white">
              {t.about.storyTitle}
            </h3>
            <p className="mt-2 leading-relaxed text-ink/75 dark:text-ice/80">
              {about.story}
            </p>

            <div className="brand-gradient mt-8 rounded-2xl p-6 text-white shadow-lg">
              <h3 className="font-heading text-lg font-semibold">
                {t.about.missionTitle}
              </h3>
              <p className="mt-2 leading-relaxed text-white/90">{about.mission}</p>
            </div>

            <h3 className="font-heading mt-10 text-lg font-semibold text-ink dark:text-white">
              {t.about.valuesTitle}
            </h3>
            <ul className="mt-4 grid gap-4 sm:grid-cols-3">
              {about.values.map((value) => (
                <li
                  key={value.title}
                  className="rounded-xl border border-ink/10 bg-white p-5 card-shadow dark:border-white/10 dark:bg-midnight/40"
                >
                  <h4 className="font-heading text-sm font-semibold text-royal dark:text-cyan">
                    {value.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-ink/70 dark:text-ice/75">
                    {value.description}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
