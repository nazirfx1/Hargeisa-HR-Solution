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
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
          <div className="reveal-img order-2 relative h-44 overflow-hidden rounded-2xl shadow-xl sm:h-56 lg:order-1 lg:h-auto lg:aspect-[3/2]">
            <Image
              src="/images/about.webp"
              alt="Hargeisa city skyline or professional team meeting"
              width={1200}
              height={800}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="order-1 lg:order-2">
            <h2 className="font-heading text-3xl font-bold text-ink sm:text-4xl dark:text-white">
              {t.about.title}
            </h2>

            <h3 className="font-heading mt-6 text-lg font-semibold text-ink dark:text-white sm:mt-8">
              {t.about.storyTitle}
            </h3>
            <p className="mt-2 text-[15px] leading-relaxed text-ink/75 dark:text-ice/80 sm:text-base">
              {about.story}
            </p>

            <div className="brand-gradient mt-6 rounded-2xl p-5 text-white shadow-lg sm:mt-8 sm:p-6">
              <h3 className="font-heading text-base font-semibold sm:text-lg">
                {t.about.missionTitle}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/90 sm:text-base">
                {about.mission}
              </p>
            </div>

            <h3 className="font-heading mt-8 text-lg font-semibold text-ink dark:text-white sm:mt-10">
              {t.about.valuesTitle}
            </h3>
            <ul className="mt-4 flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:mt-4 lg:grid lg:grid-cols-3 lg:gap-4 lg:overflow-visible lg:pb-0">
              {about.values.map((value) => (
                <li
                  key={value.title}
                  className="w-[200px] shrink-0 snap-start rounded-xl border border-ink/10 bg-white p-4 card-shadow dark:border-white/10 dark:bg-midnight/40 lg:w-auto"
                >
                  <h4 className="font-heading text-sm font-semibold text-royal dark:text-cyan">
                    {value.title}
                  </h4>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-ink/70 dark:text-ice/75 sm:mt-2 sm:text-sm">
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
