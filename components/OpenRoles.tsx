"use client";

import { useMemo, useState } from "react";
import { Briefcase, MapPin, ArrowRight } from "lucide-react";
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

export default function OpenRoles() {
  const { t } = useSite();
  const [filter, setFilter] = useState<string>("all");

  const types = useMemo(
    () => ["all" as const, ...Array.from(new Set(jobs.map((j) => j.type)))],
    [],
  );

  const visible = useMemo<Job[]>(
    () => (filter === "all" ? jobs : jobs.filter((j) => j.type === filter)),
    [filter],
  );

  const handleFilter = (type: string) => {
    startFilterTransition(() => setFilter(type));
  };

  if (jobs.length === 0) {
    return (
      <section id="jobs" className="bg-ice dark:bg-navy/20">
        <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-heading text-3xl font-bold text-ink sm:text-4xl dark:text-white">
              {t.jobs.title}
            </h2>
            <p className="mt-4 text-lg text-ink/70 dark:text-ice/80">
              {t.jobs.subtitle}
            </p>
          </div>
          <div className="mx-auto mt-10 max-w-xl rounded-2xl border border-ink/10 bg-white p-8 text-center dark:border-white/10 dark:bg-midnight/40">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-royal/10 text-royal dark:text-cyan">
              <Briefcase className="h-6 w-6" aria-hidden="true" />
            </span>
            <h3 className="font-heading mt-5 text-xl font-semibold text-ink dark:text-white">
              {t.jobs.emptyTitle}
            </h3>
            <p className="mt-3 leading-relaxed text-ink/70 dark:text-ice/80">
              {t.jobs.emptyBody}
            </p>
            <a
              href="#contact"
              className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-royal px-6 py-3 font-semibold text-white shadow-md transition hover:bg-bright"
            >
              {t.jobs.emptyCta}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="jobs" className="bg-ice dark:bg-navy/20">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-heading text-3xl font-bold text-ink sm:text-4xl dark:text-white">
            {t.jobs.title}
          </h2>
          <p className="mt-4 text-lg text-ink/70 dark:text-ice/80">
            {t.jobs.subtitle}
          </p>
        </div>

        {/* filter chips */}
        <div
          role="group"
          aria-label="Filter by type"
          className="mt-10 flex flex-wrap justify-center gap-2"
        >
          {types.map((type) => {
            const label = type === "all" ? t.jobs.all : type;
            const active = filter === type;
            return (
              <button
                key={type}
                type="button"
                onClick={() => handleFilter(type)}
                aria-pressed={active}
                className={`min-h-[44px] rounded-full border px-4 py-2 text-sm font-medium transition ${
                  active
                    ? "border-royal bg-royal text-white"
                    : "border-ink/15 bg-white text-ink/80 hover:border-royal/50 dark:border-white/15 dark:bg-midnight/40 dark:text-ice/80"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((job) => (
            <li
              key={job.id}
              className="flex flex-col rounded-2xl border border-ink/10 bg-white p-6 card-shadow dark:border-white/10 dark:bg-midnight/40"
            >
              <h3 className="font-heading text-lg font-semibold text-ink dark:text-white">
                {job.title}
              </h3>
              <p className="mt-1 text-sm font-medium text-royal dark:text-cyan">
                {job.department}
              </p>
              <p className="mt-3 flex items-center gap-1.5 text-sm text-ink/70 dark:text-ice/75">
                <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                {job.location}
                <span className="mx-1 text-ink/30 dark:text-ice/30">·</span>
                {job.type}
              </p>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-ink/75 dark:text-ice/80">
                {job.summary}
              </p>
              <a
                href="#contact"
                className="mt-5 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-royal px-4 py-2 text-sm font-semibold text-royal transition hover:bg-royal hover:text-white dark:border-cyan dark:text-cyan dark:hover:bg-cyan dark:hover:text-midnight"
              >
                {t.jobs.apply}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
