"use client";

import {
  MessageSquare,
  Search,
  ClipboardCheck,
  Users,
  MapPin,
  HeartHandshake,
  type LucideIcon,
} from "lucide-react";
import { site } from "@/content/site";
import { useSite } from "@/components/providers";

const ICONS: Record<string, LucideIcon> = {
  MessageSquare,
  Search,
  ClipboardCheck,
  Users,
  MapPin,
  HeartHandshake,
};

// One-line description per process step id (TODO: confirm with client).
const STEP_DESCRIPTIONS: Record<string, string> = {
  understand:
    "We listen to your needs, your culture and the role you need to fill.",
  search:
    "We search our network and the wider market for the right candidates.",
  screen:
    "We screen CVs, references and qualifications before shortlisting anyone.",
  interview:
    "We coordinate and support structured interviews with your team.",
  place:
    "We manage the offer, onboarding and the details of the placement.",
  "follow-up":
    "We stay in touch after placement to make sure everyone is thriving.",
};

export default function HowWeWork() {
  const { t } = useSite();

  const stepList = (
    <ol className="relative space-y-10">
      {/* connecting line */}
      <span
        aria-hidden="true"
        className="absolute left-5 top-2 bottom-2 w-px bg-ink/15 dark:bg-white/15 sm:left-[22px] lg:left-[22px]"
      />
      {site.process.map((step, i) => {
        const Icon = ICONS[step.icon] ?? MessageSquare;
        return (
          <li key={step.id} className="relative flex gap-5 pl-0">
            <span
              aria-hidden="true"
              className="z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-royal/30 bg-white text-royal shadow-sm dark:border-cyan/40 dark:bg-navy dark:text-cyan sm:h-11 sm:w-11 lg:h-11 lg:w-11"
            >
              <Icon className="h-5 w-5" />
            </span>
            <div className="pt-1">
              <p className="text-xs font-semibold uppercase tracking-wider text-royal dark:text-cyan">
                Step {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="font-heading mt-1 text-lg font-semibold text-ink dark:text-white">
                {step.title}
              </h3>
              <p className="mt-1 max-w-md text-sm leading-relaxed text-ink/70 dark:text-ice/75">
                {STEP_DESCRIPTIONS[step.id] ?? "We handle this stage carefully."}
              </p>
            </div>
          </li>
        );
      })}
    </ol>
  );

  return (
    <section id="process" className="bg-ice text-ink dark:bg-navy/60 dark:text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-16">
          <div className="lg:sticky lg:top-24 lg:self-start">
            <h2 className="font-heading text-3xl font-bold sm:text-4xl">
              {t.process.title}
            </h2>
            <p className="mt-4 max-w-md text-lg text-ink/70 dark:text-ice/80">
              {t.process.subtitle}
            </p>
          </div>
          <div>{stepList}</div>
        </div>
      </div>
    </section>
  );
}
