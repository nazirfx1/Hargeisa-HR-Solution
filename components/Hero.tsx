"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { useSite } from "@/components/providers";

export default function Hero() {
  const { t } = useSite();
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-ice via-white to-white pt-16">
      {/* soft brand blobs */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 left-[8%] h-72 w-72 rounded-full bg-bright/15 blur-3xl" />
        <div className="absolute right-[4%] top-1/3 h-80 w-80 rounded-full bg-royal/10 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-cyan/10 blur-3xl" />
      </div>

      <div className="relative mx-auto grid max-w-7xl gap-10 px-4 pb-16 pt-14 text-center sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8 lg:pb-24 lg:pt-20 lg:text-left">
        <div>
          <p className="mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-bright/30 bg-white/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-royal shadow-sm backdrop-blur">
            <span
              className="h-1.5 w-1.5 rounded-full bg-bright"
              aria-hidden="true"
            />
            {t.hero.eyebrow}
          </p>
          <h1 className="font-heading text-4xl font-extrabold leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-6xl">
            {t.hero.title}
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-ink/70 lg:mx-0">
            {t.hero.subtitle}
          </p>
          <div className="mt-9 flex flex-nowrap items-center justify-center gap-3 lg:justify-start">
            <a
              href="#contact"
              className="group flex items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-royal px-5 py-2.5 text-[13px] font-semibold text-white shadow-lg shadow-royal/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-bright hover:shadow-xl hover:shadow-royal/30"
            >
              {t.hero.hireCta}
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
            <a
              href="#contact"
              className="group flex items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-ink/15 bg-white px-5 py-2.5 text-[13px] font-semibold text-ink shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-royal hover:text-royal"
            >
              {t.hero.jobCta}
              <ArrowRight
                className="h-3.5 w-3.5 transition-all duration-300 group-hover:translate-x-1 group-hover:text-royal"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-xl lg:mx-0 lg:max-w-none">
          <div className="reveal-img overflow-hidden rounded-3xl border border-ink/10 shadow-2xl shadow-navy/15">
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
            className="absolute -bottom-6 left-0 w-full text-cyan"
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
        className="block w-full text-white"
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
