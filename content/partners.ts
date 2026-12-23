// Our Partners — logos must be official assets fetched from each
// organisation's own website (see CREDITS.md). Never redraw or recolor.
// Set `logo` to null to render a text card until an official logo is provided.

export type Partner = {
  name: string;
  /** Path under /public, or null for a text-only card. */
  logo: string | null;
  alt: string;
  url: string | null;
  /** Optional visual scale for logos that look small beside wide wordmarks. */
  scale?: number;
  /** Render the logo on a navy tile — for white/light logos on white cards. */
  darkTile?: boolean;
  /** Intrinsic aspect ratio ("w / h") used to size the navy tile. */
  logoAspect?: string;
};

export const partners: Partner[] = [
  {
    name: "Premier Bank",
    logo: "/partners/premier-bank.png",
    alt: "Premier Bank logo",
    url: "https://www.premierbank.so",
  },
  {
    name: "IBS Bank",
    logo: "/partners/ibs-bank.png",
    alt: "IBS Bank logo",
    url: "https://ibsbank.so",
  },
  {
    name: "Amal Bank",
    logo: "/partners/amal-bank.png",
    alt: "Amal Bank logo",
    url: "https://amalbankso.so",
    // Official logo is white-on-transparent — needs a dark tile to be visible.
    darkTile: true,
    logoAspect: "316 / 37",
  },
  {
    name: "SONYO NGO",
    logo: "/partners/sonyo.jpg",
    alt: "SONYO — Somaliland National Youth Organization logo",
    url: "https://www.sonyo.org",
  },
  {
    // TODO: no official logo source confirmed — provide file to use /partners/
    name: "Somaliland Women of Distinction Forum",
    logo: null,
    alt: "Somaliland Women of Distinction Forum",
    url: null,
  },
];
