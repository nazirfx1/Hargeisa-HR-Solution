"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CheckCircle2 } from "lucide-react";
import { site } from "@/content/site";
import { useSite } from "@/components/providers";

const QUESTION_COUNT = 5;
const STORAGE_KEY = "hhr-quiz";

interface QuizState {
  answers: number[];
  recommendations: string[];
}

/**
 * Simple heuristic: map answer indices to service ids.
 * Option order is identical across en/so dictionaries, so index matching is safe.
 */
function recommend(answers: number[]): string[] {
  const q = (i: number) => answers[i] ?? -1;
  const ids = new Set<string>();

  const isSeeker = q(0) === 1 || q(2) === 4; // "A job seeker" / "I'm a job seeker"
  if (isSeeker) {
    ids.add("recruitment");
    return finish(ids);
  }

  // Q1: biggest challenge — 0 finding people, 1 retaining, 2 payroll, 3 training, 4 not sure
  const challenge = q(1);
  if (challenge === 0) ids.add("recruitment");
  else if (challenge === 1) ids.add("training");
  else if (challenge === 2) ids.add("payroll-admin");
  else if (challenge === 3) ids.add("training");
  else if (challenge === 4) ids.add("hr-consulting");

  // Q2: hiring volume — larger searches lean toward executive search
  if (q(2) === 3) ids.add("executive-search");

  // Q3: existing staff help → consulting / performance
  if (q(3) === 0) ids.add("hr-consulting");

  // Q4: "right now" urgency → HR outsourcing can help capacity
  if (q(4) === 0 && ids.size < 3) ids.add("outsourcing");

  return finish(ids);
}

function finish(ids: Set<string>): string[] {
  const titles = site.services
    .filter((s) => ids.has(s.id))
    .map((s) => s.title);
  // Fallback if nothing mapped (defensive)
  if (titles.length === 0) {
    return site.services
      .filter((s) => ["recruitment", "hr-consulting", "training"].includes(s.id))
      .map((s) => s.title);
  }
  return titles.slice(0, 3);
}

type Stage = "start" | "asking" | "result";

export default function NeedsQuiz() {
  const { t } = useSite();
  const [stage, setStage] = useState<Stage>("start");
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [recs, setRecs] = useState<string[]>([]);

  const questions = t.quiz.questions;
  const options = t.quiz.options;

  function start() {
    setAnswers([]);
    setIndex(0);
    setStage("asking");
  }

  function choose(optionIndex: number) {
    const next = [...answers];
    next[index] = optionIndex;
    setAnswers(next);

    if (index === QUESTION_COUNT - 1) {
      const recommendations = recommend(next);
      setRecs(recommendations);
      setStage("result");
    } else {
      setIndex(index + 1);
    }
  }

  function back() {
    setIndex((i) => Math.max(0, i - 1));
  }

  function sendToContact() {
    const payload: QuizState = { answers, recommendations: recs };
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // storage unavailable — still navigate
    }
    // Let the contact section pick up fresh quiz results (it may have
    // mounted before the quiz was completed).
    window.dispatchEvent(new Event("hhr:quiz"));
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <section id="quiz" className="bg-white py-14 sm:py-20 dark:bg-midnight/30">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <AnimatePresence mode="wait">
          {stage === "start" && (
            <motion.div
              key="start"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="rounded-2xl border border-royal/15 bg-ice p-6 card-shadow text-center dark:border-white/10 dark:bg-navy/40 sm:p-10"
            >
              <h2 className="font-heading text-2xl font-bold text-ink dark:text-white sm:text-3xl">
                {t.quiz.title}
              </h2>
              <p className="mx-auto mt-3 max-w-md text-ink/70 dark:text-ice/70">
                {t.quiz.subtitle}
              </p>
              <button
                type="button"
                onClick={start}
                className="mt-6 inline-flex min-h-12 items-center rounded-full bg-royal px-8 font-semibold text-white transition hover:bg-bright"
              >
                {t.quiz.start}
              </button>
            </motion.div>
          )}

          {stage === "asking" && (
            <motion.div
              key={`q-${index}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="rounded-2xl border border-royal/15 bg-ice p-6 card-shadow dark:border-white/10 dark:bg-navy/40 sm:p-8"
            >
              {/* progress */}
              <div className="flex items-center justify-between text-sm font-medium text-ink/60 dark:text-ice/60">
                <span>
                  {index + 1}/{QUESTION_COUNT}
                </span>
                <div
                  className="h-2 w-40 overflow-hidden rounded-full bg-white/60 dark:bg-white/10"
                  role="progressbar"
                  aria-valuemin={1}
                  aria-valuemax={QUESTION_COUNT}
                  aria-valuenow={index + 1}
                >
                  <div
                    className="h-full rounded-full bg-royal transition-all"
                    style={{ width: `${((index + 1) / QUESTION_COUNT) * 100}%` }}
                  />
                </div>
              </div>

              <h3 className="mt-5 font-heading text-lg font-semibold text-ink dark:text-white sm:text-xl">
                {questions[index]}
              </h3>

              <div className="mt-5 grid gap-3">
                {options[index]?.map((opt, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => choose(i)}
                    className={`min-h-12 rounded-full border px-4 py-3 text-left text-sm font-medium transition sm:text-base ${
                      answers[index] === i
                        ? "border-royal bg-royal/10 text-royal dark:bg-royal/20"
                        : "border-royal/15 bg-white text-ink hover:border-royal/50 dark:border-white/10 dark:bg-midnight/40 dark:text-ice"
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>

              <div className="mt-6 flex items-center justify-between">
                <button
                  type="button"
                  onClick={back}
                  disabled={index === 0}
                  className="inline-flex min-h-11 items-center rounded-full border border-royal/30 px-5 font-semibold text-royal transition hover:bg-royal/10 disabled:opacity-40 dark:text-cyan"
                >
                  {t.quiz.back}
                </button>
                <span className="text-xs text-ink/50 dark:text-ice/50">
                  {t.quiz.next}
                </span>
              </div>
            </motion.div>
          )}

          {stage === "result" && (
            <motion.div
              key="result"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="rounded-2xl border border-royal/15 bg-ice p-6 card-shadow dark:border-white/10 dark:bg-navy/40 sm:p-10"
            >
              <div className="flex items-center gap-3">
                <CheckCircle2 className="h-8 w-8 text-royal" aria-hidden="true" />
                <h2 className="font-heading text-2xl font-bold text-ink dark:text-white sm:text-3xl">
                  {t.quiz.resultTitle}
                </h2>
              </div>

              <ul className="mt-6 flex flex-wrap gap-3">
                {recs.map((r) => (
                  <li
                    key={r}
                    className="rounded-full border border-royal/30 bg-white px-4 py-2 text-sm font-semibold text-royal dark:border-cyan/40 dark:bg-midnight/50 dark:text-cyan"
                  >
                    {r}
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap gap-4">
                <button
                  type="button"
                  onClick={sendToContact}
                  className="inline-flex min-h-12 items-center rounded-full bg-royal px-6 font-semibold text-white transition hover:bg-bright"
                >
                  {t.quiz.contactCta}
                </button>
                <button
                  type="button"
                  onClick={start}
                  className="inline-flex min-h-12 items-center rounded-full border border-royal/30 px-6 font-semibold text-royal transition hover:bg-royal/10 dark:text-cyan"
                >
                  {t.quiz.restart}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
