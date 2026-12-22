import type { MetadataRoute } from "next";
import { site } from "@/data/data-constant";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: "Aruvi",
    description: site.description,
    start_url: "/",
    display: "browser",
    background_color: "#f6f3ec",
    theme_color: "#263b32",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
