"use client";

import Image from "next/image";
import { site } from "@/content/site";
import { useSite } from "@/components/providers";

export default function AboutSection() {
  const { t } = useSite();
  const { about } = site;

  return (
    <section id="about" className="bg-ice dark:bg-navy/20">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="reveal-img overflow-hidden rounded-2xl shadow-xl">
            <Image
              src="/images/about.webp"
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
