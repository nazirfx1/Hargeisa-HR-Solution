"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, MessageCircleQuestion, Search, X } from "lucide-react";
import { site } from "@/content/site";
import { useSite } from "@/components/providers";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function FaqSection() {
  const { t } = useSite();
  const [open, setOpen] = useState<number | null>(0);
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return site.faq.map((item, i) => ({ item, i }));
    return site.faq
      .map((item, i) => ({ item, i }))
      .filter(({ item }) =>
        `${item.q} ${item.a}`.toLowerCase().includes(q),
      );
  }, [query]);

  const searching = query.trim().length > 0;

  return (
    <section id="faq" className="bg-white dark:bg-transparent">
      <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:py-20">
        {/* header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55, ease: EASE }}
          className="text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-royal/20 bg-royal/5 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-royal dark:border-cyan/30 dark:bg-cyan/10 dark:text-cyan">
            <MessageCircleQuestion className="h-3.5 w-3.5" aria-hidden="true" />
            FAQ
          </span>
          <h2 className="font-heading mt-5 text-3xl font-bold text-ink sm:text-4xl dark:text-white">
            {t.faq.title}
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-ink/60 dark:text-ice/60 sm:text-base">
            {t.faq.subtitle}
          </p>
        </motion.div>

        {/* sticky search — stays reachable while scrolling on mobile */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1, ease: EASE }}
          className="sticky top-16 z-30 -mx-4 mt-8 px-4 py-3 sm:-mx-6 sm:px-6"
        >
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/35 transition-colors dark:text-ice/40"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.faq.searchPlaceholder}
              aria-label={t.faq.searchPlaceholder}
              className="h-12 w-full rounded-full border border-ink/15 bg-white/90 pl-11 pr-11 text-sm text-ink shadow-lg shadow-ink/5 backdrop-blur transition-all duration-300 placeholder:text-ink/40 hover:border-royal/40 focus:border-royal focus:outline-none focus:ring-4 focus:ring-royal/15 dark:border-white/15 dark:bg-midnight/80 dark:text-white dark:placeholder:text-ice/40 dark:hover:border-cyan/50 dark:focus:border-cyan dark:focus:ring-cyan/20"
            />
            <AnimatePresence>
              {query && (
                <motion.button
                  type="button"
                  initial={{ opacity: 0, scale: 0.6 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.6 }}
                  onClick={() => setQuery("")}
                  aria-label={t.faq.clearSearch}
                  className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-ink/45 transition-colors hover:bg-ink/5 hover:text-ink dark:text-ice/50 dark:hover:bg-white/10 dark:hover:text-white"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </motion.button>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

        {/* accordion */}
        <div className="mt-4 space-y-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {filtered.map(({ item, i }) => {
              const isOpen = open === i;
              return (
                <motion.div
                  key={i}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.35, ease: EASE, delay: searching ? 0 : Math.min(i * 0.05, 0.3) }}
                  className={`group relative overflow-hidden rounded-2xl border bg-white transition-all duration-300 card-shadow dark:bg-midnight/40 ${
                    isOpen
                      ? "border-royal/40 shadow-xl shadow-royal/15 dark:border-cyan/50 dark:shadow-cyan/10"
                      : "border-ink/10 hover:-translate-y-0.5 hover:border-royal/30 hover:shadow-xl hover:shadow-royal/15 dark:border-white/10 dark:hover:border-cyan/40 dark:hover:shadow-cyan/10"
                  }`}
                >
                  {/* open-state accent bar */}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-royal to-cyan transition-opacity duration-300 ${
                      isOpen ? "opacity-100" : "opacity-0 group-hover:opacity-60"
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="flex min-h-14 w-full items-center gap-4 px-5 py-4 text-left"
                  >
                    <span
                      className={`font-mono text-xs font-bold tracking-wider transition-colors duration-300 ${
                        isOpen
                          ? "text-royal dark:text-cyan"
                          : "text-ink/30 group-hover:text-royal/70 dark:text-ice/30 dark:group-hover:text-cyan/70"
                      }`}
                      aria-hidden="true"
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="flex-1 font-heading text-[15px] font-semibold leading-snug text-ink transition-colors group-hover:text-royal dark:text-white dark:group-hover:text-cyan sm:text-base">
                      {item.q}
                    </span>
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                        isOpen
                          ? "rotate-45 border-royal bg-royal text-white dark:border-cyan dark:bg-cyan dark:text-midnight"
                          : "border-ink/15 text-ink/50 group-hover:border-royal/50 group-hover:text-royal dark:border-white/15 dark:text-ice/50 dark:group-hover:border-cyan/60 dark:group-hover:text-cyan"
                      }`}
                    >
                      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: EASE }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-5 pl-14 sm:pl-16">
                          <p className="text-sm leading-relaxed text-ink/75 dark:text-ice/80 sm:text-[15px]">
                            {item.a}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* empty state */}
        <AnimatePresence>
          {searching && filtered.length === 0 && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-6 flex flex-col items-center rounded-2xl border border-dashed border-ink/20 px-6 py-12 text-center dark:border-white/15"
            >
              <Search className="h-8 w-8 text-ink/25 dark:text-ice/30" aria-hidden="true" />
              <p className="mt-3 max-w-xs text-sm text-ink/60 dark:text-ice/60">
                {t.faq.noResults}
              </p>
              <button
                type="button"
                onClick={() => setQuery("")}
                className="mt-4 inline-flex min-h-10 items-center rounded-full border border-royal/40 px-5 text-sm font-semibold text-royal transition hover:bg-royal hover:text-white dark:border-cyan/40 dark:text-cyan dark:hover:bg-cyan dark:hover:text-midnight"
              >
                {t.faq.clearSearch}
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* CTA card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15, ease: EASE }}
          className="relative mt-12 overflow-hidden rounded-3xl bg-gradient-to-br from-[#071B49] via-[#0A2A6B] to-[#0866E8] p-7 text-center shadow-2xl shadow-royal/30 sm:p-10"
        >
          <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#02ABF9]/30 blur-3xl" />
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-20 -left-10 h-48 w-48 rounded-full bg-cyan/20 blur-3xl" />
          <h3 className="font-heading relative text-xl font-bold text-white sm:text-2xl">
            {t.faq.ctaTitle}
          </h3>
          <p className="relative mx-auto mt-2 max-w-sm text-sm leading-relaxed text-white/75">
            {t.faq.ctaBody}
          </p>
          <a
            href="#contact"
            className="group relative mt-6 inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-7 text-sm font-bold text-[#0866E8] shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl"
          >
            {t.faq.ctaButton}
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
