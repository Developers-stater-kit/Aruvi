"use client";

import Link from "next/link";
import { useCallback, useRef, useState } from "react";
import { bookingCopy, navigation } from "@/data/data-constant";
import { Lockup } from "@/components/brand/Wordmark";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { MenuLines } from "@/components/ui/Icons";
import { useBooking } from "./BookingProvider";
import { BookingProgress } from "./BookingProgress";
import s from "./BookingHeader.module.css";

/**
 * /book header: the prototype notice, the wordmark and the progress line. No
 * main navigation and no footer, as on the boards; the phone keeps its menu.
 */
export function BookingHeader() {
  const { state } = useBooking();
  const done = state.step === "done";
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const closeMenu = useCallback(() => {
    setMenuOpen(false);
    menuButton.current?.focus();
  }, []);

  return (
    <>
      <p className={s.notice}>
        <span className={s.long}>{bookingCopy.notice}</span>
        <span className={s.short}>{bookingCopy.noticeMobile}</span>
      </p>
      <header className={done ? `${s.header} ${s.compact}` : s.header}>
        <Link href="/" aria-label={navigation.homeLabel} className={s.logo}>
          <Lockup label={null} />
        </Link>
        <button
          ref={menuButton}
          type="button"
          className={s.menuButton}
          aria-label={navigation.openMenu}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen(true)}
        >
          <MenuLines />
        </button>
      </header>
      {done ? null : <BookingProgress />}
      <MobileMenu open={menuOpen} onClose={closeMenu} pathname="/book" />
    </>
  );
}
