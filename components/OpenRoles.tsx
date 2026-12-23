"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  Briefcase,
  ChevronDown,
  MapPin,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import { jobs, type Job } from "@/content/jobs";
import { useSite } from "@/components/providers";

function startFilterTransition(update: () => void) {
  const doc = document as Document & {
    startViewTransition?: (callback: () => void) => void;
  };
  if (typeof doc.startViewTransition === "function") {
    try {
      doc.startViewTransition(update);
      return;
    } catch {
      // View transitions failed — fall through.
    }
  }
  update();
}

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.55, ease: "easeOut" as const },
};

export default function OpenRoles() {
  const { t } = useSite();
  const [filter, setFilter] = useState<string>("all");
  const [query, setQuery] = useState("");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const types = useMemo(
    () => ["all" as const, ...Array.from(new Set(jobs.map((j) => j.type)))],
    [],
  );

  const typeCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const job of jobs) {
      counts.set(job.type, (counts.get(job.type) ?? 0) + 1);
    }
    return counts;
  }, []);

  const stats = useMemo(() => {
    const departments = new Set(jobs.map((j) => j.department));
    const locations = new Set(jobs.map((j) => j.location));
    return { roles: jobs.length, departments: departments.size, locations: locations.size };
  }, []);

  const visible = useMemo<Job[]>(() => {
    const q = query.trim().toLowerCase();
    return jobs.filter((j) => {
      if (filter !== "all" && j.type !== filter) return false;
      if (!q) return true;
      return [j.title, j.department, j.location, j.type, j.summary]
        .join(" ")
        .toLowerCase()
        .includes(q);
    });
  }, [filter, query]);

  const handleFilter = (type: string) => {
    startFilterTransition(() => setFilter(type));
  };

  const clearFilters = () => {
    startFilterTransition(() => {
      setFilter("all");
      setQuery("");
    });
  };

  const hasFilters = filter !== "all" || query.trim() !== "";

  return (
    <section
      id="jobs"
      className="relative overflow-hidden bg-ice dark:bg-navy/20"
    >
      {/* decorative gradient blobs */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 right-[-10%] h-72 w-72 rounded-full bg-royal/10 blur-3xl" />
        <div className="absolute bottom-[-15%] left-[-8%] h-80 w-80 rounded-full bg-cyan/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        {/* header */}
        <motion.div {...fadeUp} className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-royal/20 bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-royal dark:border-cyan/30 dark:bg-midnight/40 dark:text-cyan">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            {t.jobs.badge}
          </span>
          <h2 className="font-heading mt-5 text-3xl font-bold text-ink sm:text-4xl dark:text-white">
            {t.jobs.title}
          </h2>
          <p className="mt-4 text-lg text-ink/70 dark:text-ice/80">
            {t.jobs.subtitle}
          </p>
        </motion.div>

        {jobs.length === 0 ? (
          /* empty state */
          <motion.div
            {...fadeUp}
            transition={{ ...fadeUp.transition, delay: 0.1 }}
            className="relative mx-auto mt-12 max-w-xl"
          >
            <div
              aria-hidden="true"
              className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-royal via-bright to-cyan opacity-40 blur-xl"
            />
            <div className="relative rounded-3xl border border-ink/10 bg-white p-8 text-center card-shadow-lg sm:p-10 dark:border-white/10 dark:bg-midnight/50">
              <motion.span
                initial={{ scale: 0.8, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2, type: "spring", stiffness: 200, damping: 15 }}
                className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl brand-gradient text-white shadow-lg shadow-royal/30"
              >
                <Briefcase className="h-7 w-7" aria-hidden="true" />
              </motion.span>
              <h3 className="font-heading mt-6 text-xl font-semibold text-ink sm:text-2xl dark:text-white">
                {t.jobs.emptyTitle}
              </h3>
              <p className="mt-3 leading-relaxed text-ink/70 dark:text-ice/80">
                {t.jobs.emptyBody}
              </p>
              <a
                href="#contact"
                onClick={() => {
                  window.dispatchEvent(new Event("hhr:seeker"));
                }}
                className="mt-7 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-royal px-7 py-3 font-semibold text-white shadow-md shadow-royal/25 transition hover:-translate-y-0.5 hover:bg-bright"
              >
                {t.jobs.emptyCta}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        ) : (
          <>
            {/* stats */}
            <motion.div
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: 0.05 }}
              className="mx-auto mt-10 grid max-w-2xl grid-cols-3 gap-3"
            >
              {[
                { value: stats.roles, label: t.jobs.statsRoles },
                { value: stats.departments, label: t.jobs.statsDepartments },
                { value: stats.locations, label: t.jobs.statsLocations },
              ].map((s) => (
                <div
                  key={s.label}
                  className="rounded-2xl border border-ink/10 bg-white px-3 py-4 text-center card-shadow dark:border-white/10 dark:bg-midnight/40"
                >
                  <p className="font-heading text-2xl font-bold brand-gradient-text sm:text-3xl">
                    {s.value}
                  </p>
                  <p className="mt-1 text-[11px] font-medium uppercase tracking-wider text-ink/50 dark:text-ice/60 sm:text-xs">
                    {s.label}
                  </p>
                </div>
              ))}
            </motion.div>

            {/* search */}
            <motion.div
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: 0.1 }}
              className="relative mx-auto mt-8 max-w-xl"
            >
              <Search
                className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/40 dark:text-ice/50"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.jobs.search}
                aria-label={t.jobs.search}
                className="min-h-[48px] w-full rounded-2xl border border-ink/10 bg-white py-3 pl-11 pr-11 text-sm text-ink shadow-sm transition placeholder:text-ink/40 focus:border-royal focus:outline-none focus:ring-2 focus:ring-royal/20 dark:border-white/10 dark:bg-midnight/40 dark:text-white dark:placeholder:text-ice/40"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label={t.jobs.clearFilters}
                  className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-ink/50 transition hover:bg-ice hover:text-ink dark:text-ice/60 dark:hover:bg-white/10 dark:hover:text-white"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </motion.div>

            {/* filter pills with sliding indicator */}
            <motion.div
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: 0.15 }}
              role="group"
              aria-label="Filter by type"
              className="mt-6 flex flex-wrap items-center justify-center gap-2"
            >
              {types.map((type) => {
                const label = type === "all" ? t.jobs.all : type;
                const count =
                  type === "all" ? jobs.length : (typeCounts.get(type) ?? 0);
                const active = filter === type;
                return (
                  <button
                    key={type}
                    type="button"
                    onClick={() => handleFilter(type)}
                    aria-pressed={active}
                    className={`relative min-h-[44px] rounded-full px-4 py-2 text-sm font-medium transition ${
                      active ? "text-white" : "text-ink/70 hover:text-royal dark:text-ice/70 dark:hover:text-cyan"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="jobs-filter-pill"
                        className="absolute inset-0 rounded-full brand-gradient shadow-md shadow-royal/25"
                        transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      />
                    )}
                    <span className="relative z-10 inline-flex items-center gap-1.5">
                      {label}
                      <span
                        className={`rounded-full px-1.5 py-0.5 text-[11px] font-semibold leading-none ${
                          active
                            ? "bg-white/20 text-white"
                            : "bg-ink/5 text-ink/50 dark:bg-white/10 dark:text-ice/60"
                        }`}
                      >
                        {count}
                      </span>
                    </span>
                  </button>
                );
              })}
            </motion.div>

            {/* results count + clear */}
            <div className="mt-6 flex items-center justify-center gap-3 text-sm text-ink/60 dark:text-ice/70">
              <span>{t.jobs.results(visible.length)}</span>
              {hasFilters && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="font-semibold text-royal underline-offset-2 transition hover:text-bright hover:underline dark:text-cyan"
                >
                  {t.jobs.clearFilters}
                </button>
              )}
            </div>

            {/* job cards */}
            {visible.length === 0 ? (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                className="mx-auto mt-8 max-w-md rounded-2xl border border-dashed border-ink/15 bg-white/60 p-8 text-center dark:border-white/15 dark:bg-midnight/30"
              >
                <p className="font-heading font-semibold text-ink dark:text-white">
                  {t.jobs.noResultsTitle}
                </p>
                <p className="mt-2 text-sm text-ink/70 dark:text-ice/80">
                  {t.jobs.noResultsBody}
                </p>
                <button
                  type="button"
                  onClick={clearFilters}
                  className="mt-4 inline-flex min-h-[44px] items-center rounded-full bg-royal px-5 py-2 text-sm font-semibold text-white transition hover:bg-bright"
                >
                  {t.jobs.clearFilters}
                </button>
              </motion.div>
            ) : (
              <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                <AnimatePresence mode="popLayout">
                  {visible.map((job, i) => {
                    const expanded = expandedId === job.id;
                    return (
                      <motion.li
                        key={job.id}
                        layout
                        initial={{ opacity: 0, y: 24 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.96 }}
                        viewport={{ once: true, margin: "-60px" }}
                        transition={{
                          duration: 0.45,
                          delay: Math.min(i * 0.06, 0.3),
                          ease: "easeOut",
                        }}
                        className="group flex flex-col overflow-hidden rounded-2xl border border-ink/10 bg-white card-shadow transition duration-300 hover:-translate-y-1 hover:border-royal/30 dark:border-white/10 dark:bg-midnight/40"
                      >
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedId(expanded ? null : job.id)
                          }
                          aria-expanded={expanded}
                          className="flex flex-1 flex-col p-6 text-left"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-royal/10 text-royal transition group-hover:bg-royal group-hover:text-white dark:bg-cyan/10 dark:text-cyan dark:group-hover:bg-cyan dark:group-hover:text-midnight">
                              <Briefcase className="h-5 w-5" aria-hidden="true" />
                            </span>
                            <ChevronDown
                              className={`mt-1 h-4 w-4 shrink-0 text-ink/40 transition-transform duration-300 dark:text-ice/50 ${
                                expanded ? "rotate-180 text-royal dark:text-cyan" : ""
                              }`}
                              aria-hidden="true"
                            />
                          </div>
                          <h3 className="font-heading mt-4 text-lg font-semibold leading-snug text-ink dark:text-white">
                            {job.title}
                          </h3>
                          <span className="mt-2 inline-flex w-fit rounded-full bg-royal/10 px-2.5 py-1 text-xs font-semibold text-royal dark:bg-cyan/15 dark:text-cyan">
                            {job.department}
                          </span>
                          <p className="mt-3 flex items-center gap-1.5 text-sm text-ink/70 dark:text-ice/75">
                            <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                            {job.location}
                            <span className="mx-1 text-ink/30 dark:text-ice/30">·</span>
                            {job.type}
                          </p>
                          <p className="mt-3 flex-1 text-sm leading-relaxed text-ink/75 dark:text-ice/80">
                            {job.summary}
                          </p>
                        </button>

                        <AnimatePresence initial={false}>
                          {expanded && (
                            <motion.div
                              key="details"
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.3, ease: "easeInOut" }}
                              className="overflow-hidden"
                            >
                              <div className="border-t border-ink/10 px-6 pb-6 pt-4 dark:border-white/10">
                                {job.responsibilities.length > 0 && (
                                  <>
                                    <h4 className="text-xs font-semibold uppercase tracking-wider text-royal dark:text-cyan">
                                      {t.jobs.responsibilitiesTitle}
                                    </h4>
                                    <ul className="mt-2 space-y-1.5">
                                      {job.responsibilities.map((r, idx) => (
                                        <li
                                          key={idx}
                                          className="flex items-start gap-2 text-sm text-ink/75 dark:text-ice/80"
                                        >
                                          <span
                                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan"
                                            aria-hidden="true"
                                          />
                                          {r}
                                        </li>
                                      ))}
                                    </ul>
                                  </>
                                )}
                                <a
                                  href="#contact"
                                  onClick={() => {
                                    try {
                                      sessionStorage.setItem(
                                        "hhr-apply",
                                        job.title,
                                      );
                                    } catch {
                                      // storage unavailable
                                    }
                                    window.dispatchEvent(new Event("hhr:apply"));
                                  }}
                                  className="mt-5 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-royal px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-royal/25 transition hover:bg-bright"
                                >
                                  {t.jobs.apply}
                                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                                </a>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </motion.li>
                    );
                  })}
                </AnimatePresence>
              </ul>
            )}
          </>
        )}
      </div>
    </section>
  );
}
