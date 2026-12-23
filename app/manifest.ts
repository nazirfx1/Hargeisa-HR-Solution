import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Hargeisa HR Solution",
    short_name: "Hargeisa HR",
    description:
      "HR solutions agency in Hargeisa, Somaliland — recruitment, executive search, HR consulting and more.",
    start_url: "/",
    display: "standalone",
    background_color: "#001054",
    theme_color: "#005bd8",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      {
        src: "/icons/icon-maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
