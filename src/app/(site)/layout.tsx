import type { ReactNode } from "react";
import { SiteShell } from "@/components/layout/SiteShell";

/**
 * Pages read the current season from the date in Kolkata (5.4), so they are
 * rebuilt at most once an hour rather than frozen at build time.
 */
export const revalidate = 3600;

export default function SiteLayout({ children }: { children: ReactNode }) {
  return <SiteShell>{children}</SiteShell>;
}
