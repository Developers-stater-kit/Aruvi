import type { ReactNode } from "react";
import { navigation } from "@/data/data-constant";
import { FixedBookingBar } from "./FixedBookingBar";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";

/** Header, main content, footer and the mobile booking bar. Used by pages and the 404. */
export function SiteShell({ children, bookingBar = true }: { children: ReactNode; bookingBar?: boolean }) {
  return (
    <>
      <a href="#main" className="skip-link">
        {navigation.skipLink}
      </a>
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        {children}
      </main>
      <SiteFooter />
      {bookingBar ? <FixedBookingBar /> : null}
    </>
  );
}
