"use client";

import Image from "next/image";
import { site } from "@/content/site";
import { useSite } from "@/components/providers";

export default function FounderSection() {
  const { t } = useSite();
  const { ceo } = site;

  return (
    <section id="founder" className="brand-gradient text-white">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-16 lg:px-8 lg:py-24">
        <div className="reveal-img mx-auto w-full max-w-sm overflow-hidden rounded-2xl shadow-2xl shadow-midnight/40 lg:max-w-none">
          <Image
            src="/brand/ceo.png"
            alt="Salma Mohamed Aidid, CEO and Founder of Hargeisa HR Solution"
            width={800}
            height={1000}
            className="h-auto w-full object-cover"
          />
        </div>

        <div>
          <h2 className="font-heading text-3xl font-bold sm:text-4xl">
            {t.founder.title}
          </h2>
          <p className="mt-3 text-lg font-semibold text-cyan">
            {ceo.name} · {ceo.title} ({t.founder.role})
          </p>

          {ceo.quote && (
            <blockquote className="mt-6 border-l-4 border-cyan/60 pl-5 text-lg italic leading-relaxed text-white/90">
              {/* TODO: needs Salma's approval before publishing */}
              {ceo.quote}
            </blockquote>
          )}

          {ceo.bio && (
            <p className="mt-6 leading-relaxed text-white/85">{ceo.bio}</p>
          )}

          <a
            href="#contact"
            className="mt-8 inline-flex min-h-[44px] items-center rounded-lg bg-white px-6 py-3 font-semibold text-midnight shadow-lg transition hover:bg-ice"
          >
            {t.founder.cta}
          </a>
        </div>
      </div>
    </section>
  );
}
