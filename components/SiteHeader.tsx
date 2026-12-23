"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useSite } from "@/components/providers";
import { site } from "@/content/site";

const NAV = [
  { href: "#services", key: "services" },
  { href: "#industries", key: "industries" },
  { href: "#process", key: "process" },
  { href: "#about", key: "about" },
  { href: "#founder", key: "founder" },
  { href: "#jobs", key: "jobs" },
  { href: "#faq", key: "faq" },
  { href: "#contact", key: "contact" },
] as const;

export default function SiteHeader() {
  const { t, lang, setLang, theme, toggleTheme } = useSite();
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

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors ${
        scrolled || open
          ? "bg-white/90 shadow-sm backdrop-blur-md dark:bg-midnight/90"
          : "bg-transparent"
      }`}
    >
      {/* Progress bar is pure CSS scroll-driven; hidden fallback via JS-free approach */}
      <div className="scroll-progress" aria-hidden="true" />
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo sits on a white panel in dark mode — navy wordmark disappears on dark bg */}
        <Link
          href="#top"
          className="flex min-w-[150px] items-center rounded-lg bg-white px-2 py-1"
          aria-label={site.name}
        >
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
              className="text-sm font-medium text-ink/80 transition hover:text-royal dark:text-ice/80 dark:hover:text-cyan"
            >
              {t.nav[key]}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setLang(lang === "en" ? "so" : "en")}
            className="rounded-md border border-ink/15 px-2.5 py-1.5 text-sm font-semibold text-ink transition hover:border-royal hover:text-royal dark:border-ice/25 dark:text-ice"
            aria-label={t.a11y.langToggle}
          >
            {lang === "en" ? "SO" : "EN"}
          </button>
          <button
            type="button"
            onClick={toggleTheme}
            className="flex h-10 w-10 items-center justify-center rounded-md border border-ink/15 text-ink transition hover:border-royal hover:text-royal dark:border-ice/25 dark:text-ice"
            aria-label={t.a11y.themeToggle}
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <a
            href="#contact"
            className="hidden rounded-md bg-royal px-4 py-2 text-sm font-semibold text-white transition hover:bg-bright sm:inline-block"
          >
            {lang === "en" ? "Get in touch" : "La xiriir"}
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-md border border-ink/15 text-ink dark:border-ice/25 dark:text-ice lg:hidden"
            aria-label={open ? t.a11y.menuClose : t.a11y.menuOpen}
            aria-expanded={open}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Full-screen mobile menu */}
      <div
        className={`fixed inset-0 top-16 z-40 flex flex-col bg-midnight px-6 pb-10 pt-6 transition-all duration-300 lg:hidden ${
          open
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-4 opacity-0"
        }`}
        aria-hidden={!open}
      >
        <nav className="flex flex-col gap-1" aria-label="Mobile">
          {NAV.map(({ href, key }) => (
            <a
              key={key}
              href={href}
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-3 font-heading text-xl font-semibold text-ice transition hover:bg-white/10 hover:text-cyan"
            >
              {t.nav[key]}
            </a>
          ))}
        </nav>
        <a
          href="#contact"
          onClick={() => setOpen(false)}
          className="mt-6 rounded-lg bg-royal px-4 py-3 text-center font-semibold text-white"
        >
          {t.contact.title}
        </a>
        <div className="mt-auto flex items-center justify-between border-t border-white/10 pt-4 text-sm text-ice/70">
          <span>{site.contact.email}</span>
          <span>{site.contact.phone}</span>
        </div>
      </div>
    </header>
  );
}
