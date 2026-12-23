"use client";

import Image from "next/image";
import type { ComponentType, ReactNode } from "react";
import {
  ArrowUp,
  ChevronDown,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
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

const SOCIALS = [
  { key: "linkedin", label: "LinkedIn", href: site.socials.linkedin },
  { key: "facebook", label: "Facebook", href: site.socials.facebook },
  { key: "instagram", label: "Instagram", href: site.socials.instagram },
].filter((s) => s.href);

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-4 w-4">
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.55V9h3.57v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.55C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.72C24 .77 23.2 0 22.22 0z" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-4 w-4">
      <path d="M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.09 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.7 4.53-4.7 1.31 0 2.68.24 2.68.24v2.97h-1.51c-1.49 0-1.95.93-1.95 1.89v2.26h3.32l-.53 3.49h-2.79V24C19.61 23.09 24 18.1 24 12.07z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-4 w-4">
      <path d="M12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63c-.79.3-1.46.72-2.13 1.38A5.88 5.88 0 0 0 .63 4.14C.33 4.9.13 5.78.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91.3.79.72 1.46 1.38 2.13.67.66 1.34 1.08 2.13 1.38.76.3 1.64.5 2.91.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56a5.88 5.88 0 0 0 2.13-1.38 5.88 5.88 0 0 0 1.38-2.13c.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91a5.88 5.88 0 0 0-1.38-2.13A5.88 5.88 0 0 0 19.86.63C19.1.33 18.22.13 16.95.07 15.67.01 15.26 0 12 0zm0 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.72 3.72 0 0 1-1.38-.9 3.72 3.72 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23-.06-1.27-.07-1.65-.07-4.85s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41 1.27-.06 1.65-.07 4.85-.07zM12 5.84A6.16 6.16 0 1 0 18.16 12 6.16 6.16 0 0 0 12 5.84zM12 16a4 4 0 1 1 4-4 4 4 0 0 1-4 4zm7.85-10.4a1.44 1.44 0 1 1-1.44-1.44 1.44 1.44 0 0 1 1.44 1.44z" />
    </svg>
  );
}

const SOCIAL_ICONS: Record<string, ComponentType> = {
  linkedin: LinkedInIcon,
  facebook: FacebookIcon,
  instagram: InstagramIcon,
};

function DesktopFooter() {
  const { t } = useSite();
  const waHref = `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(
    site.contact.whatsappMessage
  )}`;

  return (
    <div className="relative overflow-hidden bg-midnight text-white">
      {/* accent line + ambient glows */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[42rem] max-w-none -translate-x-1/2 rounded-full bg-royal/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-48 -right-24 h-80 w-80 rounded-full bg-cyan/15 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 pt-14 sm:px-6 lg:px-8 lg:pt-20">
        {/* CTA band */}
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm sm:p-8 lg:p-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 brand-gradient opacity-[0.08]"
          />
          <div className="relative flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <h2 className="font-heading text-2xl font-bold sm:text-3xl">
                {t.footer.ctaTitle}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ice/70 sm:text-base">
                {t.footer.ctaBody}
              </p>
            </div>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <a
                href="#contact"
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-royal px-6 text-sm font-semibold text-white shadow-lg shadow-royal/30 transition hover:bg-bright"
              >
                {t.footer.ctaHire}
              </a>
              <a
                href="#jobs"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/25 px-6 text-sm font-semibold text-white transition hover:border-cyan hover:text-cyan"
              >
                {t.footer.ctaJobs}
              </a>
            </div>
          </div>
        </div>

        {/* Link columns */}
        <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-4">
            <div className="inline-block rounded-xl bg-white/95 px-3 py-2">
              <Image
                src="/brand/logo.png"
                alt={site.name}
                width={1200}
                height={400}
                className="h-9 w-auto sm:h-10"
              />
            </div>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-ice/70">
              {t.footer.tagline}
            </p>
            {site.headquarters && (
              <p className="mt-3 flex items-center gap-2 text-sm text-ice/60">
                <MapPin className="h-4 w-4 shrink-0 text-cyan" aria-hidden="true" />
                {site.headquarters}
              </p>
            )}

            {SOCIALS.length > 0 && (
              <div className="mt-6">
                <h3 className="font-heading text-xs font-semibold uppercase tracking-widest text-ice/60">
                  {t.footer.followUs}
                </h3>
                <div className="mt-3 flex gap-3">
                  {SOCIALS.map(({ key, label, href }) => {
                    const Icon = SOCIAL_ICONS[key];
                    return (
                      <a
                        key={key}
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={label}
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-ice/80 transition hover:border-cyan hover:bg-cyan/15 hover:text-cyan"
                      >
                        <Icon />
                      </a>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Quick links */}
          <nav aria-label="Footer" className="lg:col-span-2">
            <h2 className="font-heading text-xs font-semibold uppercase tracking-widest text-cyan">
              {t.footer.quickLinks}
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 sm:grid-cols-1 lg:grid-cols-1">
              {NAV.map(({ href, key }) => (
                <li key={key}>
                  <a
                    href={href}
                    className="group inline-flex items-center gap-1.5 text-sm text-ice/70 transition hover:text-white"
                  >
                    <span className="h-px w-0 bg-cyan transition-all duration-300 group-hover:w-3" />
                    {t.nav[key]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Services */}
          <div className="lg:col-span-3">
            <h2 className="font-heading text-xs font-semibold uppercase tracking-widest text-cyan">
              {t.footer.servicesTitle}
            </h2>
            <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
              {site.services.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="group inline-flex items-center gap-1.5 text-sm text-ice/70 transition hover:text-white"
                  >
                    <span className="h-px w-0 bg-cyan transition-all duration-300 group-hover:w-3" />
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h2 className="font-heading text-xs font-semibold uppercase tracking-widest text-cyan">
              {t.footer.contactTitle}
            </h2>
            <ul className="mt-4 space-y-3.5 text-sm">
              <li>
                <a
                  href={`mailto:${site.contact.email}`}
                  className="flex items-center gap-2.5 text-ice/70 transition hover:text-cyan"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/5 text-cyan">
                    <Mail size={15} aria-hidden="true" />
                  </span>
                  <span className="break-all">{site.contact.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={site.contact.phoneHref}
                  className="flex items-center gap-2.5 text-ice/70 transition hover:text-cyan"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/5 text-cyan">
                    <Phone size={15} aria-hidden="true" />
                  </span>
                  {site.contact.phone}
                </a>
              </li>
              <li>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-ice/70 transition hover:text-cyan"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/5 text-cyan">
                    <WhatsAppIcon className="h-4 w-4" />
                  </span>
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 py-6 sm:flex-row sm:items-center">
          <p className="max-w-xl text-xs leading-relaxed text-ice/50">
            {t.footer.privacy}
          </p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="group inline-flex min-h-10 items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 text-xs font-semibold text-ice/80 transition hover:border-cyan hover:text-cyan"
          >
            {t.footer.backToTop}
            <ArrowUp
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </div>
  );
}

/* ================= Mobile footer (< lg) ================= */

function MobileAccordion({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <details className="group rounded-2xl border border-white/10 bg-white/5">
      <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between px-4 py-3 text-sm font-semibold text-white [&::-webkit-details-marker]:hidden">
        {title}
        <ChevronDown
          className="h-4 w-4 shrink-0 text-cyan transition-transform duration-300 group-open:rotate-180"
          aria-hidden="true"
        />
      </summary>
      <div className="border-t border-white/10 px-4 py-3">{children}</div>
    </details>
  );
}

function MobileFooter() {
  const { t } = useSite();
  const waHref = `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(
    site.contact.whatsappMessage
  )}`;

  return (
    <div className="relative overflow-hidden bg-midnight text-white">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-64 w-[30rem] max-w-none -translate-x-1/2 rounded-full bg-royal/25 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 pb-8 pt-10 sm:px-6">
        {/* Brand */}
        <div className="flex items-center gap-4">
          <div className="inline-block shrink-0 rounded-xl bg-white/95 px-3 py-2">
            <Image
              src="/brand/logo-mobile.png"
              alt={site.name}
              width={1536}
              height={1024}
              className="h-9 w-auto"
            />
          </div>
          <div className="min-w-0">
            {site.headquarters && (
              <p className="flex items-center gap-1.5 text-xs text-ice/60">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-cyan" aria-hidden="true" />
                <span className="truncate">{site.headquarters}</span>
              </p>
            )}
            <p className="mt-1 text-sm leading-snug text-ice/70">
              {t.footer.tagline}
            </p>
          </div>
        </div>

        {/* Quick contact actions */}
        <div className="mt-6 grid grid-cols-3 gap-2.5">
          <a
            href={site.contact.phoneHref}
            className="flex min-h-14 flex-col items-center justify-center gap-1.5 rounded-full border border-white/10 bg-white/5 text-ice/80 transition active:border-cyan active:text-cyan"
          >
            <Phone className="h-5 w-5 text-cyan" aria-hidden="true" />
            <span className="text-[11px] font-semibold">{t.nav.contact}</span>
          </a>
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-14 flex-col items-center justify-center gap-1.5 rounded-full bg-gradient-to-br from-[#25D366] to-[#128C7E] text-white shadow-lg shadow-[#25D366]/30 transition active:brightness-90"
          >
            <WhatsAppIcon className="h-5 w-5" />
            <span className="text-[11px] font-semibold">WhatsApp</span>
          </a>
          <a
            href={`mailto:${site.contact.email}`}
            className="flex min-h-14 flex-col items-center justify-center gap-1.5 rounded-full border border-white/10 bg-white/5 text-ice/80 transition active:border-cyan active:text-cyan"
          >
            <Mail className="h-5 w-5 text-cyan" aria-hidden="true" />
            <span className="text-[11px] font-semibold">Email</span>
          </a>
        </div>

        {/* Compact CTA */}
        <div className="mt-4 grid grid-cols-2 gap-2.5">
          <a
            href="#contact"
            className="inline-flex min-h-12 items-center justify-center rounded-full bg-royal px-4 text-sm font-semibold text-white transition active:bg-bright"
          >
            {t.footer.ctaHire}
          </a>
          <a
            href="#jobs"
            className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/25 px-4 text-sm font-semibold text-white transition active:border-cyan active:text-cyan"
          >
            {t.footer.ctaJobs}
          </a>
        </div>

        {/* Collapsible link groups */}
        <div className="mt-6 space-y-2.5">
          <MobileAccordion title={t.footer.quickLinks}>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5">
              {NAV.map(({ href, key }) => (
                <li key={key}>
                  <a
                    href={href}
                    className="text-sm text-ice/70 transition hover:text-white"
                  >
                    {t.nav[key]}
                  </a>
                </li>
              ))}
            </ul>
          </MobileAccordion>

          <MobileAccordion title={t.footer.servicesTitle}>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5">
              {site.services.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="text-sm text-ice/70 transition hover:text-white"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </MobileAccordion>
        </div>

        {/* Socials */}
        {SOCIALS.length > 0 && (
          <div className="mt-6">
            <h3 className="font-heading text-xs font-semibold uppercase tracking-widest text-ice/60">
              {t.footer.followUs}
            </h3>
            <div className="mt-3 flex gap-3">
              {SOCIALS.map(({ key, label, href }) => {
                const Icon = SOCIAL_ICONS[key];
                return (
                  <a
                    key={key}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-ice/80 transition active:border-cyan active:text-cyan"
                  >
                    <Icon />
                  </a>
                );
              })}
            </div>
          </div>
        )}

        {/* Bottom bar */}
        <div className="mt-8 border-t border-white/10 pt-5">
          <p className="text-xs leading-relaxed text-ice/50">{t.footer.privacy}</p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="group mt-4 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 text-sm font-semibold text-ice/80 transition active:border-cyan active:text-cyan"
          >
            {t.footer.backToTop}
            <ArrowUp
              className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </div>
  );
}

export default function SiteFooter() {
  return (
    <footer>
      <div className="lg:hidden">
        <MobileFooter />
      </div>
      <div className="hidden lg:block">
        <DesktopFooter />
      </div>
    </footer>
  );
}
