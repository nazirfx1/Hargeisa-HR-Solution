"use client";

import Image from "next/image";
import { MapPin } from "lucide-react";
import { site } from "@/content/site";
import { useSite } from "@/components/providers";

export default function FounderSection() {
  const { t } = useSite();
  const { ceo } = site;

  return (
    <section id="founder" className="bg-white dark:bg-transparent">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-16 lg:px-8 lg:py-24">
        <div className="relative mx-auto w-full max-w-sm lg:max-w-none">
          <div
            aria-hidden="true"
            className="animate-float-soft absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-royal/15 via-cyan/10 to-transparent blur-2xl"
          />
          <div className="reveal-zoom relative overflow-hidden rounded-2xl border border-ink/10 shadow-xl shadow-navy/10 dark:border-white/10">
            <Image
              src="/brand/ceo.png"
              alt="Salma Mohamed Aidid, CEO and Founder of Hargeisa HR Solution"
              width={800}
              height={1000}
              className="h-auto w-full object-cover"
            />
            <div className="founder-chip absolute inset-x-4 bottom-4 flex items-center gap-3 rounded-xl border border-white/40 bg-white/85 px-4 py-3 shadow-lg backdrop-blur-md sm:inset-x-auto sm:right-4 sm:w-auto dark:border-white/10 dark:bg-midnight/80">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-royal/10 text-royal">
                <MapPin className="h-4.5 w-4.5" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block font-heading text-sm font-bold leading-tight text-ink dark:text-white">
                  {ceo.name}
                </span>
                <span className="block text-xs text-ink/60 dark:text-ice/70">
                  {ceo.title} · Hargeisa
                </span>
              </span>
            </div>
          </div>
        </div>

        <div>
          <h2 className="font-heading text-3xl font-bold text-ink dark:text-white sm:text-4xl">
            {t.founder.title}
          </h2>
          <p className="mt-3 text-lg font-semibold text-royal dark:text-cyan">
            {ceo.name} · {ceo.title} ({t.founder.role})
          </p>

          {ceo.quote && (
            <blockquote className="mt-6 border-l-4 border-cyan pl-5 text-lg italic leading-relaxed text-ink/80 dark:text-white/90">
              {/* TODO: needs Salma's approval before publishing */}
              {ceo.quote}
            </blockquote>
          )}

          {ceo.bio && (
            <p className="mt-6 leading-relaxed text-ink/75 dark:text-ice/85">
              {ceo.bio}
            </p>
          )}

          <a
            href="#contact"
            className="mt-8 inline-flex min-h-[44px] items-center rounded-xl brand-gradient px-6 py-3 font-semibold text-white shadow-lg shadow-royal/25 transition hover:opacity-90"
          >
            {t.founder.cta}
          </a>
        </div>
      </div>
    </section>
  );
}
