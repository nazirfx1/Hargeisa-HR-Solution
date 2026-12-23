"use client";

import { Plus } from "lucide-react";
import { site } from "@/content/site";
import { useSite } from "@/components/providers";

export default function FaqSection() {
  const { t } = useSite();

  return (
    <section id="faq" className="bg-white dark:bg-transparent">
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <h2 className="font-heading text-center text-3xl font-bold text-ink sm:text-4xl dark:text-white">
          {t.faq.title}
        </h2>

        <div className="mt-12 space-y-4">
          {site.faq.map((item, i) => (
            <details
              key={i}
              className="group rounded-xl border border-ink/10 bg-white card-shadow open:shadow-lg dark:border-white/10 dark:bg-midnight/40"
            >
              <summary className="flex min-h-[56px] cursor-pointer items-center justify-between gap-4 px-5 py-4 font-heading text-base font-semibold text-ink dark:text-white">
                {item.q}
                <Plus
                  className="h-5 w-5 shrink-0 text-royal transition-transform duration-300 group-open:rotate-45 dark:text-cyan"
                  aria-hidden="true"
                />
              </summary>
              <div className="px-5 pb-5">
                <p className="leading-relaxed text-ink/75 dark:text-ice/80">
                  {item.a}
                </p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
