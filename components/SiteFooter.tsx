"use client";

import Image from "next/image";
import { Mail, MessageCircle, Phone } from "lucide-react";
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

const hasSocials = Boolean(
  site.socials.linkedin || site.socials.facebook || site.socials.instagram
);

export default function SiteFooter() {
  const { t } = useSite();
  const waHref = `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(
    site.contact.whatsappMessage
  )}`;

  return (
    <footer className="border-t border-ink/10 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="inline-block rounded-xl border border-ink/10 bg-white px-3 py-2 shadow-sm">
              <Image
                src="/brand/logo.png"
                alt={site.name}
                width={1200}
                height={400}
                className="h-10 w-auto sm:h-12"
              />
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink/70">
              {t.footer.tagline}
            </p>
            {site.headquarters && (
              <p className="mt-2 text-sm text-ink/50">{site.headquarters}</p>
            )}
          </div>

          {/* Quick links */}
          <nav aria-label="Footer">
            <h2 className="font-heading text-sm font-semibold uppercase tracking-wider text-royal">
              {t.footer.quickLinks}
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 sm:grid-cols-1">
              {NAV.map(({ href, key }) => (
                <li key={key}>
                  <a
                    href={href}
                    className="text-sm text-ink/70 transition hover:text-royal"
                  >
                    {t.nav[key]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <h2 className="font-heading text-sm font-semibold uppercase tracking-wider text-royal">
              {t.footer.contactTitle}
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={`mailto:${site.contact.email}`}
                  className="flex items-center gap-2 text-ink/70 transition hover:text-royal"
                >
                  <Mail size={16} className="shrink-0 text-royal" />
                  {site.contact.email}
                </a>
              </li>
              <li>
                <a
                  href={site.contact.phoneHref}
                  className="flex items-center gap-2 text-ink/70 transition hover:text-royal"
                >
                  <Phone size={16} className="shrink-0 text-royal" />
                  {site.contact.phone}
                </a>
              </li>
              <li>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-ink/70 transition hover:text-royal"
                >
                  <MessageCircle size={16} className="shrink-0 text-royal" />
                  WhatsApp
                </a>
              </li>
            </ul>

            {hasSocials && (
              <div className="mt-6 flex gap-3">
                {site.socials.linkedin && (
                  <a
                    href={site.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-ink/60 transition hover:text-royal"
                    aria-label="LinkedIn"
                  >
                    LinkedIn
                  </a>
                )}
                {site.socials.facebook && (
                  <a
                    href={site.socials.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-ink/60 transition hover:text-royal"
                    aria-label="Facebook"
                  >
                    Facebook
                  </a>
                )}
                {site.socials.instagram && (
                  <a
                    href={site.socials.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-ink/60 transition hover:text-royal"
                    aria-label="Instagram"
                  >
                    Instagram
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="border-t border-ink/10">
        <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8">
          <p className="text-xs text-ink/50">{t.footer.privacy}</p>
        </div>
      </div>
    </footer>
  );
}
