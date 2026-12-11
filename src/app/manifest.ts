import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Quoteasily",
    short_name: "Quoteasily",
    description: "Contractor quoting software for every trade",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#2450f0",
    icons: [
      { src: "/icon.png", sizes: "512x512", type: "image/png" },
      { src: "/logo.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
