"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navigation, notices, rooms, roomPage } from "@/data/data-constant";
import type { Room, RoomSlug } from "@/types/content";
import { Button } from "@/components/ui/Button";
import { todayIn } from "@/lib/dates";
import { fill, formatINR, nightsText } from "@/lib/format";
import { quote } from "@/lib/pricing";
import { lowestRateOverall, nextSeason, seasonForDate } from "@/lib/season";
import { readStoredBooking } from "@/lib/booking/storage";
import { bookingHref } from "@/lib/booking/url";
import { cx } from "@/lib/format";
import s from "./FixedBookingBar.module.css";

interface BarText {
  price: string;
  note: string;
  href: string;
}

function defaultText(pathname: string): BarText {
  const room = (rooms as Room[]).find((r) => pathname === `/stay/${r.slug}`);
  if (room) {
    const season = nextSeason(seasonForDate(todayIn()).slug);
    return {
      price: `${formatINR(season.rates[room.slug])} ${notices.fixedBarFrom}`,
      note: fill(roomPage.mobileSample, { season: season.name }),
      href: bookingHref({ room: room.slug }),
    };
  }
  return {
    price: `From ${formatINR(lowestRateOverall())} ${notices.fixedBarFrom}`,
    note: notices.sampleRate,
    href: navigation.checkDates.href,
  };
}

/** With dates and a room chosen, the bar shows the stay's total (U15). */
function storedText(): BarText | null {
  const stored = readStoredBooking();
  if (!stored?.arrive || !stored.leave || !stored.room) return null;
  const q = quote({
    room: stored.room as RoomSlug,
    arrive: stored.arrive,
    leave: stored.leave,
    rooms: stored.rooms,
    adults: stored.adults,
    children: stored.children,
    extras: stored.extras,
  });
  const room = (rooms as Room[]).find((r) => r.slug === stored.room);
  return {
    price: `${formatINR(q.total)} for ${nightsText(q.nightCount)}`,
    note: `Sample total, ${room?.name ?? ""}`,
    href: "/book",
  };
}

/**
 * Fixed mobile booking bar, handoff 3.6 and 7.3: 84 px, price left, Check dates
 * right. Hidden on /book, in the open menu and while the footer notice is in view.
 */
export function FixedBookingBar() {
  const pathname = usePathname();
  const [text, setText] = useState<BarText>(() => defaultText(pathname));
  const [footerInView, setFooterInView] = useState(false);

  useEffect(() => {
    const update = () => setText(storedText() ?? defaultText(pathname));
    update();
    window.addEventListener("aruvi-booking", update);
    return () => window.removeEventListener("aruvi-booking", update);
  }, [pathname]);

  useEffect(() => {
    const notice = document.getElementById("footer-notice");
    if (!notice || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => setFooterInView(entry.isIntersecting), {
      rootMargin: "0px 0px -84px 0px",
    });
    observer.observe(notice);
    return () => observer.disconnect();
  }, [pathname]);

  if (pathname.startsWith("/book")) return null;

  return (
    <div className={cx(s.bar, footerInView && s.away)} aria-hidden={footerInView || undefined}>
      <p className={s.text}>
        <span className={s.price}>{text.price}</span>
        <span className={s.note}>{text.note}</span>
      </p>
      <Button href={text.href} className={s.cta} tabIndex={footerInView ? -1 : undefined}>
        {navigation.checkDates.label}
      </Button>
    </div>
  );
}
