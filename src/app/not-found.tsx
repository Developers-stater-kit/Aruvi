import type { Metadata } from "next";
import { errorPages } from "@/data/data-constant";
import { NotFoundView } from "@/components/layout/NotFoundView";
import { SiteShell } from "@/components/layout/SiteShell";

export const metadata: Metadata = {
  title: errorPages.notFound.title,
  robots: { index: false, follow: true },
};

/** Site-wide 404 with the full header and footer (2.17), without the booking bar. */
export default function NotFound() {
  return (
    <SiteShell bookingBar={false}>
      <NotFoundView />
    </SiteShell>
  );
}
