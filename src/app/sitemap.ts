import type { MetadataRoute } from "next";
import { articles, experiences, rooms, site } from "@/data/data-constant";

/** Every page except /book, /privacy and /terms (handoff 11). */
const PAGES = ["/", "/stay", "/seasons", "/experiences", "/dining", "/house", "/getting-here", "/journal", "/contact", "/policies", "/faq"];

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ...PAGES,
    ...rooms.map((r: { slug: string }) => `/stay/${r.slug}`),
    ...experiences.map((e: { slug: string }) => `/experiences/${e.slug}`),
    ...articles.map((a: { slug: string }) => `/journal/${a.slug}`),
  ];
  return paths.map((path) => ({
    url: new URL(path, site.url).toString(),
    changeFrequency: path === "/" || path === "/seasons" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : 0.7,
  }));
}
