"use client";

import Image from "next/image";
import {
  Fragment,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type MouseEvent as ReactMouseEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { Handshake, Pause, Play } from "lucide-react";
import { partners, type Partner } from "@/content/partners";
import { useSite } from "@/components/providers";

// The track holds REPEAT identical groups; the CSS animation translates
// -25% (= one group) per loop, so any constant drag offset stays seamless.
const REPEAT = 4;

const reducedMotionSubscribe = (cb: () => void) => {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};
const reducedMotionSnapshot = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function PartnerCard({
  partner,
  duplicate = false,
}: {
  partner: Partner;
  duplicate?: boolean;
}) {
  const body = (
    <>
      {partner.logo ? (
        partner.darkTile ? (
          // White/light logo — sits on a navy tile that hugs the logo's shape.
          <span className="flex items-center justify-center rounded-lg bg-navy px-3 py-2">
            <span
              className="relative block"
              style={{
                width: "var(--partner-logo-w)",
                aspectRatio: partner.logoAspect ?? "4 / 1",
              }}
            >
              <Image
                src={partner.logo}
                alt={partner.alt}
                fill
                sizes="(max-width: 640px) 45vw, 220px"
                className="object-contain"
              />
            </span>
          </span>
        ) : (
          <span
            className="relative flex items-center justify-center"
            style={{
              width: "var(--partner-logo-w)",
              height: "var(--partner-logo-h)",
            }}
          >
            <Image
              src={partner.logo}
              alt={partner.alt}
              fill
              sizes="(max-width: 640px) 45vw, 220px"
              className="object-contain"
              style={
                partner.scale
                  ? { transform: `scale(${partner.scale})` }
                  : undefined
              }
            />
          </span>
        )
      ) : (
        <>
          <span className="flex items-center justify-center">
            <Handshake className="h-9 w-9 text-royal/60" aria-hidden="true" />
          </span>
          <span className="mt-3 line-clamp-2 px-2 text-center text-sm font-semibold leading-snug text-ink">
            {partner.name}
          </span>
        </>
      )}
      <svg
        className="partner-wave pointer-events-none absolute inset-x-4 bottom-0 h-3 w-[calc(100%-2rem)]"
        viewBox="0 0 200 12"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M0 8 Q 12.5 3 25 8 T 50 8 T 75 8 T 100 8 T 125 8 T 150 8 T 175 8 T 200 8"
          fill="none"
          stroke="#005bd8"
          strokeWidth="2"
          pathLength={100}
        />
        <path
          d="M0 10 Q 12.5 5 25 10 T 50 10 T 75 10 T 100 10 T 125 10 T 150 10 T 175 10 T 200 10"
          fill="none"
          stroke="#02abf9"
          strokeWidth="2"
          pathLength={100}
        />
      </svg>
    </>
  );

  const cls =
    "partner-card relative flex h-(--partner-card-h) w-(--partner-card-w) shrink-0 flex-col items-center justify-center rounded-2xl bg-white px-4 card-shadow focus-visible:outline-none";

  if (partner.url) {
    return (
      <a
        href={partner.url}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={duplicate ? -1 : undefined}
        className={cls}
      >
        {body}
      </a>
    );
  }
  return <div className={cls}>{body}</div>;
}

export default function PartnersSection() {
  const { t } = useSite();
  const reducedMotion = useSyncExternalStore(
    reducedMotionSubscribe,
    reducedMotionSnapshot,
    () => false,
  );

  const sliderRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const offsetRef = useRef(0);
  const dragRef = useRef<{
    id: number;
    startX: number;
    start: number;
    moved: boolean;
  } | null>(null);
  const visibleRef = useRef(true);
  const suppressClick = useRef(false);
  const [userPaused, setUserPaused] = useState(false);

  // Pause when off screen + one-shot heading reveal on entry.
  useEffect(() => {
    const slider = sliderRef.current;
    if (!slider) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        slider.classList.toggle("is-offscreen", !entry.isIntersecting);
        visibleRef.current = entry.isIntersecting;
      },
      { threshold: 0.05 },
    );
    io.observe(slider);

    const heading = headingRef.current;
    let headingIo: IntersectionObserver | null = null;
    if (heading) {
      headingIo = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            heading.classList.add("is-visible");
            headingIo?.disconnect();
          }
        },
        { threshold: 0.3 },
      );
      headingIo.observe(heading);
    }

    return () => {
      io.disconnect();
      headingIo?.disconnect();
    };
  }, []);

  // Gentle center-scale + cyan glow, driven per frame while visible.
  useEffect(() => {
    if (reducedMotion) return;
    const viewport = viewportRef.current;
    if (!viewport) return;

    let raf = 0;
    const tick = () => {
      if (visibleRef.current && !document.hidden) {
        const cx = window.innerWidth / 2;
        viewport.querySelectorAll<HTMLElement>(".partner-card").forEach((card) => {
          const r = card.getBoundingClientRect();
          const d = Math.abs(r.left + r.width / 2 - cx);
          const norm = Math.max(0, 1 - d / (r.width * 1.15));
          card.style.setProperty("--s", (1 + 0.07 * norm).toFixed(3));
          card.classList.toggle("partner-card--center", norm > 0.5);
        });
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reducedMotion]);

  // Pointer drag — works for mouse and touch; resumes after release.
  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    const viewport = viewportRef.current;
    if (!viewport) return;
    viewport.setPointerCapture(e.pointerId);
    dragRef.current = {
      id: e.pointerId,
      startX: e.clientX,
      start: offsetRef.current,
      moved: false,
    };
    sliderRef.current?.classList.add("is-dragging");
  };

  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.id !== e.pointerId) return;
    const dx = e.clientX - drag.startX;
    if (Math.abs(dx) > 6) drag.moved = true;
    offsetRef.current = drag.start + dx;
    if (trackRef.current) {
      trackRef.current.style.translate = `${offsetRef.current}px`;
    }
  };

  const endDrag = (e: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.id !== e.pointerId) return;
    dragRef.current = null;
    sliderRef.current?.classList.remove("is-dragging");
    if (drag.moved) {
      suppressClick.current = true;
      setTimeout(() => {
        suppressClick.current = false;
      }, 60);
    }
    try {
      viewportRef.current?.releasePointerCapture(e.pointerId);
    } catch {
      // pointer already released
    }
  };

  const onClickCapture = (e: ReactMouseEvent<HTMLDivElement>) => {
    if (suppressClick.current) {
      e.preventDefault();
      e.stopPropagation();
    }
  };

  const heading = (
    <div ref={headingRef} className="reveal-once mx-auto max-w-2xl text-center">
      <h2 className="font-heading text-3xl font-bold text-ink sm:text-4xl">
        {t.partners.title}
      </h2>
      <p className="mt-4 text-lg text-ink/70">{t.partners.subtitle}</p>
    </div>
  );

  if (reducedMotion) {
    return (
      <section id="partners" className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          {heading}
          <ul className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {partners.map((p) => (
              <li key={p.name} className="flex">
                <PartnerCard partner={p} />
              </li>
            ))}
          </ul>
        </div>
      </section>
    );
  }

  return (
    <section id="partners" className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        {heading}

        <div
          ref={sliderRef}
          className={`partner-slider relative mt-12${userPaused ? " is-paused" : ""}`}
        >
          {/* edge fades */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-white to-transparent sm:w-20"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-white to-transparent sm:w-20"
          />

          <div
            ref={viewportRef}
            className="overflow-hidden [touch-action:pan-y]"
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
            onClickCapture={onClickCapture}
          >
            <div ref={trackRef} className="partner-track flex w-max">
              {Array.from({ length: REPEAT }).map((_, r) => (
                <ul
                  key={r}
                  className="flex items-center gap-3 pr-3"
                  aria-hidden={r > 0 || undefined}
                >
                  {partners.map((p, i) => (
                    <Fragment key={p.name}>
                      <li className="flex items-center gap-3">
                        <PartnerCard partner={p} duplicate={r > 0} />
                        <span
                          aria-hidden="true"
                          className="partner-divider shrink-0"
                          style={{
                            animationDelay: `${i * 0.3 + r * 0.12}s`,
                          }}
                        />
                      </li>
                    </Fragment>
                  ))}
                </ul>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => setUserPaused((p) => !p)}
            aria-pressed={userPaused}
            aria-label={userPaused ? t.partners.play : t.partners.pause}
            title={userPaused ? t.partners.play : t.partners.pause}
            className="absolute -bottom-2 right-0 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-ink/10 bg-white text-ink/70 card-shadow transition hover:border-royal/40 hover:text-royal"
          >
            {userPaused ? (
              <Play className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Pause className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
