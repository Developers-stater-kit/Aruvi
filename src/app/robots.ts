import type { MetadataRoute } from "next";
import { site } from "@/data/data-constant";

/**
 * The concept is not indexed unless NEXT_PUBLIC_ALLOW_INDEXING=true, so a
 * fictional hotel does not show up in search as if it were real.
 */
export default function robots(): MetadataRoute.Robots {
  if (!site.allowIndexing) return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/book"] },
    sitemap: new URL("/sitemap.xml", site.url).toString(),
  };
}
