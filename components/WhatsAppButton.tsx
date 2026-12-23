"use client";

import WhatsAppIcon from "@/components/WhatsAppIcon";
import { site } from "@/content/site";

export default function WhatsAppButton() {
  const href = `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(
    site.contact.whatsappMessage
  )}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp"
      className="fixed bottom-5 right-5 z-40 print:hidden"
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 animate-ping rounded-full bg-[#02ABF9]/40"
      />
      <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#02ABF9] text-white shadow-lg transition-transform hover:scale-105">
        <WhatsAppIcon className="h-7 w-7" />
      </span>
    </a>
  );
}
