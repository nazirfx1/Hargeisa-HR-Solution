"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowUpRight, X } from "lucide-react";
import { useSite } from "@/components/providers";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { site } from "@/content/site";

const NAV = [
  { href: "#about", key: "about" },
  { href: "#services", key: "services" },
  { href: "#founder", key: "founder" },
  { href: "#industries", key: "industries" },
  { href: "#process", key: "process" },
  { href: "#jobs", key: "jobs" },
  { href: "#faq", key: "faq" },
  { href: "#contact", key: "contact" },
] as const;

export default function SiteHeader() {
  const { t, lang, setLang } = useSite();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const waHref = `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(
    site.contact.whatsappMessage,
  )}`;

  // Portaled to <body>: the header's backdrop-blur would otherwise trap
  // position:fixed descendants inside the 64px header box.
  const mobileMenu = (
    <>
      {/* Backdrop */}
      <div
        aria-hidden="true"
        onClick={() => setOpen(false)}
        className={`fixed inset-0 z-[70] bg-midnight/70 backdrop-blur-sm transition-all duration-300 lg:hidden ${
          open ? "opacity-100" : "pointer-events-none invisible opacity-0"
        }`}
      />

      {/* Slide-in panel */}
      <div
        className={`fixed right-0 top-0 z-[70] flex h-full w-[78%] max-w-xs flex-col bg-midnight text-white shadow-2xl transition-[transform,visibility] duration-300 ease-out lg:hidden ${
          open
            ? "translate-x-0"
            : "pointer-events-none invisible translate-x-full"
        }`}
        aria-hidden={!open}
        role="dialog"
        aria-modal="true"
        aria-label={t.a11y.menuOpen}
      >
        {/* Ambient brand glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div className="absolute -top-32 left-1/2 h-72 w-[30rem] max-w-none -translate-x-1/2 rounded-full bg-royal/30 blur-3xl" />
          <div className="absolute -bottom-24 -right-20 h-64 w-64 rounded-full bg-cyan/15 blur-3xl" />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan to-transparent"
          />
        </div>

        {/* Top bar: logo + close */}
        <div className="relative flex items-center justify-between px-4 pb-2 pt-[calc(1rem+env(safe-area-inset-top))]">
          <Link
            href="#top"
            aria-label={site.name}
            onClick={() => setOpen(false)}
            className="inline-block rounded-lg bg-white/95 px-2.5 py-1.5"
          >
            <Image
              src="/brand/logo-mobile.png"
              alt={site.name}
              width={1536}
              height={1024}
              className="h-7 w-auto"
            />
          </Link>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition active:border-cyan active:text-cyan"
            aria-label={t.a11y.menuClose}
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        {/* Staggered nav links */}
        <nav
          className="relative flex flex-1 flex-col justify-center px-5"
          aria-label="Mobile"
        >
          {NAV.map(({ href, key }, i) => (
            <a
              key={key}
              href={href}
              onClick={() => setOpen(false)}
              style={{
                transitionDelay: open ? `${60 + i * 45}ms` : "0ms",
              }}
              className={`group flex items-center gap-2.5 border-b border-white/10 py-2.5 transition-all duration-500 ${
                open ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
              }`}
            >
              <span className="w-6 shrink-0 font-heading text-[11px] font-bold text-cyan/70">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="font-heading text-lg font-bold text-white transition-colors group-hover:text-cyan sm:text-xl">
                {t.nav[key]}
              </span>
              <ArrowUpRight
                className="ml-auto h-4 w-4 shrink-0 text-ice/30 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cyan"
                aria-hidden="true"
              />
            </a>
          ))}
        </nav>

        {/* Bottom actions */}
        <div
          className="relative px-5 pb-[calc(1.75rem+env(safe-area-inset-bottom))] pt-3"
          style={{
            transitionDelay: open ? `${60 + NAV.length * 45}ms` : "0ms",
          }}
        >
          <div className="flex gap-2.5">
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="flex min-h-11 flex-1 items-center justify-center rounded-full bg-royal px-3 text-[13px] font-semibold text-white shadow-lg shadow-royal/30 transition active:bg-bright"
            >
              {t.contact.title}
            </a>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              aria-label="WhatsApp"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#25D366] to-[#128C7E] text-white shadow-lg shadow-[#25D366]/40 transition active:scale-95"
            >
              <WhatsAppIcon className="h-[18px] w-[18px]" />
            </a>
          </div>
          <div className="mt-4 flex items-center justify-between gap-2 text-[11px] text-ice/50">
            <button
              type="button"
              onClick={() => setLang(lang === "en" ? "so" : "en")}
              className="rounded-full border border-white/15 bg-white/5 px-2.5 py-1 font-semibold text-ice transition active:border-cyan active:text-cyan"
              aria-label={t.a11y.langToggle}
            >
              {lang === "en" ? "SO" : "EN"}
            </button>
            <span className="truncate">{site.contact.email}</span>
            <a
              href={site.contact.phoneHref}
              className="shrink-0 transition hover:text-cyan"
            >
              {site.contact.phone}
            </a>
          </div>
        </div>
      </div>
    </>
  );

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled || open
            ? "border-b border-ink/10 bg-white/85 shadow-sm backdrop-blur-xl"
            : "border-b border-transparent bg-white/40 backdrop-blur-sm"
        }`}
      >
        <div className="scroll-progress" aria-hidden="true" />
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Logo on a white panel keeps the navy wordmark legible */}
          <Link href="#top" aria-label={site.name}>
            <Image
              src="/brand/logo.png"
              alt={site.name}
              width={2172}
              height={724}
              className="h-9 w-auto"
              priority
            />
          </Link>

          <nav className="hidden items-center gap-5 lg:flex" aria-label="Main">
            {NAV.map(({ href, key }) => (
              <a
                key={key}
                href={href}
                className="text-sm font-medium text-ink/70 transition hover:text-royal"
              >
                {t.nav[key]}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setLang(lang === "en" ? "so" : "en")}
              className="rounded-full border border-ink/15 bg-white px-3 py-1.5 text-sm font-semibold text-ink transition hover:border-royal hover:text-royal"
              aria-label={t.a11y.langToggle}
            >
              {lang === "en" ? "SO" : "EN"}
            </button>
            <a
              href="#contact"
              className="hidden rounded-full bg-royal px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-royal/25 transition hover:bg-bright sm:inline-block"
            >
              {lang === "en" ? "Get in touch" : "La xiriir"}
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 bg-white text-ink transition hover:border-royal lg:hidden"
              aria-label={open ? t.a11y.menuClose : t.a11y.menuOpen}
              aria-expanded={open}
            >
              {/* Animated burger → X morph */}
              <span className="relative block h-5 w-6" aria-hidden="true">
                <span
                  className={`absolute left-0 h-0.5 w-6 rounded-full bg-current transition-all duration-300 ${
                    open ? "top-1/2 -translate-y-1/2 rotate-45" : "top-[6px]"
                  }`}
                />
                <span
                  className={`absolute left-0 h-0.5 w-6 rounded-full bg-current transition-all duration-300 ${
                    open ? "top-1/2 -translate-y-1/2 -rotate-45" : "top-[13px]"
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      {typeof document !== "undefined" &&
        createPortal(mobileMenu, document.body)}
    </>
  );
}
