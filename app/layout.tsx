import type { Metadata, Viewport } from "next";
import { Montserrat, Figtree } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";
import { site } from "@/content/site";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://hargeisa-hr-solution.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${site.name} — HR Solutions Agency in Hargeisa, Somaliland`,
    template: `%s — ${site.name}`,
  },
  description:
    "Hargeisa HR Solution is an HR solutions agency founded in 2025 in Hargeisa, Somaliland. Recruitment, executive search, HR consulting, payroll, training and HR outsourcing.",
  keywords: [
    "HR solutions",
    "recruitment",
    "Hargeisa",
    "Somaliland",
    "executive search",
    "HR consulting",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: site.name,
    title: `${site.name} — HR Solutions Agency in Hargeisa`,
    description:
      "The right people for Hargeisa's next chapter. Recruitment, executive search, HR consulting and more.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#001054" },
  ],
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  foundingDate: String(site.founded),
  address: {
    "@type": "PostalAddress",
    addressLocality: "Hargeisa",
    addressCountry: "SO",
  },
  email: site.contact.email,
  telephone: site.contact.phone,
  founder: {
    "@type": "Person",
    name: site.ceo.name,
    jobTitle: site.ceo.title,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${montserrat.variable} ${figtree.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col bg-white text-ink dark:bg-midnight dark:text-ice">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
