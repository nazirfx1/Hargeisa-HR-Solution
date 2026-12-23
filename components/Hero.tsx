"use client";

import Image from "next/image";
import { useSite } from "@/components/providers";

export default function Hero() {
  const { t } = useSite();
  return (
    <section id="top" className="relative overflow-hidden bg-midnight pt-16">
      {/* gradient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-[480px] w-[720px] -translate-x-1/2 rounded-full bg-royal/30 blur-3xl"
      />
      <div className="relative mx-auto grid max-w-7xl gap-10 px-4 pb-16 pt-14 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8 lg:pb-24 lg:pt-20">
        <div>
          <p className="mb-4 inline-flex items-center rounded-full border border-cyan/40 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-cyan">
            {t.hero.eyebrow}
          </p>
          <h1 className="font-heading text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">
            {t.hero.title}
          </h1>
          <p className="mt-5 max-w-xl text-lg text-ice/80">{t.hero.subtitle}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#contact"
              className="rounded-lg bg-royal px-6 py-3 font-semibold text-white shadow-lg shadow-royal/30 transition hover:bg-bright"
            >
              {t.hero.hireCta}
            </a>
            <a
              href="#jobs"
              className="rounded-lg border border-white/25 px-6 py-3 font-semibold text-white transition hover:border-cyan hover:text-cyan"
            >
              {t.hero.jobCta}
            </a>
          </div>
        </div>
        <div className="relative">
          <div className="reveal-img overflow-hidden rounded-2xl shadow-2xl shadow-black/40">
            <Image
              src="/images/hero.webp"
              alt="Professionals collaborating in an East African office"
              width={1200}
              height={800}
              priority
              className="h-full w-full object-cover"
            />
          </div>
          {/* wave accent under image */}
          <svg
            viewBox="0 0 400 60"
            className="absolute -bottom-6 left-0 w-full text-cyan/70"
            aria-hidden="true"
          >
            <path
              d="M0 30 Q 50 0 100 30 T 200 30 T 300 30 T 400 30"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
            />
            <path
              d="M0 45 Q 50 15 100 45 T 200 45 T 300 45 T 400 45"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              opacity="0.5"
            />
          </svg>
        </div>
      </div>
      {/* wave transition into next section */}
      <svg
        viewBox="0 0 1440 90"
        preserveAspectRatio="none"
        className="block w-full text-ice dark:text-[#0a1a4a]"
        aria-hidden="true"
      >
        <path
          d="M0 90 L0 45 Q 360 0 720 45 T 1440 45 L1440 90 Z"
          fill="currentColor"
        />
      </svg>
    </section>
  );
}
