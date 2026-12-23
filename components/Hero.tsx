"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { useSite } from "@/components/providers";

export default function Hero() {
  const { t } = useSite();
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#EAF4FF] via-[#F6FAFF] to-white pt-16">
      {/* ambient cinematic lighting */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 left-[6%] h-96 w-96 rounded-full bg-[#0866E8]/12 blur-3xl" />
        <div className="absolute right-[2%] top-1/4 h-[28rem] w-[28rem] rounded-full bg-[#02ABF9]/10 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-[#0866E8]/10 blur-3xl" />
        {/* fine grid texture */}
        <div
          className="absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage:
              "linear-gradient(rgb(8 102 232 / 0.05) 1px, transparent 1px), linear-gradient(90deg, rgb(8 102 232 / 0.05) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
            maskImage:
              "radial-gradient(ellipse 80% 60% at 50% 0%, black 30%, transparent 75%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 80% 60% at 50% 0%, black 30%, transparent 75%)",
          }}
        />
      </div>

      <div className="relative mx-auto grid max-w-7xl gap-10 px-4 pb-16 pt-12 text-center sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:px-8 lg:pb-24 lg:pt-16 lg:text-left">
        {/* LEFT — content */}
        <div>
          <p className="mb-6 inline-flex w-fit items-center gap-2.5 rounded-full border border-[#0866E8]/20 bg-white/70 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#0866E8] shadow-sm shadow-[#0866E8]/10 backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0866E8]" aria-hidden="true" />
            {t.hero.eyebrow}
          </p>
          <h1 className="font-heading text-4xl font-extrabold leading-[1.06] tracking-tight text-[#071B49] sm:text-5xl xl:text-[4.25rem]">
            {t.hero.title}
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-[#071B49]/65 lg:mx-0">
            {t.hero.subtitle}
          </p>
          <div className="mt-9 flex flex-nowrap items-center justify-center gap-3 lg:justify-start">
            <a
              href="#contact"
              onClick={() => window.dispatchEvent(new Event("hhr:employer"))}
              className="group flex items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-[#0866E8] px-5 py-2.5 text-[13px] font-semibold text-white shadow-lg shadow-[#0866E8]/30 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0757C4] hover:shadow-xl hover:shadow-[#0866E8]/40"
            >
              {t.hero.hireCta}
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
            <a
              href="#contact"
              onClick={() => window.dispatchEvent(new Event("hhr:employer"))}
              className="group flex items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-[#071B49]/12 bg-white/80 px-5 py-2.5 text-[13px] font-semibold text-[#071B49] shadow-sm backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-[#0866E8]/40 hover:text-[#0866E8]"
            >
              {t.hero.jobCta}
              <ArrowRight
                className="h-3.5 w-3.5 transition-all duration-300 group-hover:translate-x-1 group-hover:text-[#0866E8]"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>

        {/* RIGHT — cinematic visual (full-bleed on mobile) */}
        <div className="relative hidden -mx-4 w-[calc(100%+2rem)] sm:-mx-6 sm:w-[calc(100%+3rem)] lg:mx-0 lg:block lg:w-full">
          {/* ambient glow behind the frame (desktop only — full-bleed on mobile) */}
          <div
            aria-hidden="true"
            className="absolute -inset-6 hidden rounded-[2.5rem] bg-gradient-to-br from-[#0866E8]/20 via-[#02ABF9]/10 to-transparent blur-2xl lg:block"
          />
          <div className="reveal-img relative aspect-[2/1] overflow-hidden rounded-b-[2rem] shadow-2xl shadow-[#071B49]/25 ring-1 ring-[#071B49]/5 sm:aspect-[16/9] lg:aspect-[16/9] lg:rounded-[1.75rem]">
            {/* desktop visual */}
            <Image
              src="/images/hero-v2.webp"
              alt="Hargeisa HR Solution team collaborating in a modern office"
              width={1600}
              height={900}
              priority
              className="hidden h-full w-full object-cover lg:block"
            />
            {/* mobile visual */}
            <Image
              src="/images/hero-mobile-v2.webp"
              alt="Hargeisa HR Solution team collaborating in a modern office"
              width={1200}
              height={675}
              priority
              className="h-full w-full object-cover object-center lg:hidden"
            />
            {/* light cinematic grade — does not cover faces */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0866E8]/10 via-transparent to-white/10"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#EAF4FF]/30 via-transparent to-transparent"
            />
            {/* mobile: melt top edge into hero bg + bottom edge into page */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#F6FAFF] via-transparent to-white/70 lg:hidden"
            />
          </div>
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
