"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useSite } from "@/components/providers";

type Path = "employer" | "seeker";

export default function PathsSection() {
  const { t } = useSite();
  const [path, setPath] = useState<Path>("employer");

  return (
    <section id="paths" className="bg-white py-14 dark:bg-navy/40 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="font-heading text-center text-2xl font-bold text-ink dark:text-white sm:text-3xl">
          {t.paths.title}
        </h2>

        {/* toggle */}
        <div
          role="group"
          aria-label={t.paths.title}
          className="mx-auto mt-6 flex max-w-md rounded-full bg-white p-1.5 shadow-sm dark:bg-midnight/60 dark:ring-1 dark:ring-white/10"
        >
          {(["employer", "seeker"] as const).map((p) => (
            <button
              key={p}
              type="button"
              aria-pressed={path === p}
              onClick={() => setPath(p)}
              className={`min-h-11 flex-1 rounded-full px-4 text-sm font-semibold transition sm:text-base ${
                path === p
                  ? "brand-gradient text-white shadow-md"
                  : "text-ink/70 hover:text-royal dark:text-ice/70 dark:hover:text-cyan"
              }`}
            >
              {p === "employer" ? t.paths.employer : t.paths.seeker}
            </button>
          ))}
        </div>

        {/* animated panel */}
        <div className="mx-auto mt-8 max-w-2xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={path}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="rounded-2xl border border-royal/15 bg-white p-6 shadow-lg shadow-royal/10 dark:border-white/10 dark:bg-midnight/50 sm:p-8"
            >
              <p className="text-base leading-relaxed text-ink/80 dark:text-ice/80">
                {path === "employer" ? t.paths.employerBody : t.paths.seekerBody}
              </p>
              <a
                href={path === "employer" ? "#contact" : "#jobs"}
                className="mt-6 inline-flex min-h-12 items-center rounded-lg bg-royal px-6 font-semibold text-white transition hover:bg-bright"
              >
                {path === "employer" ? t.paths.employerCta : t.paths.seekerCta}
              </a>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
