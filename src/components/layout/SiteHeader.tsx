"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { navigation } from "@/data/data-constant";
import { Lockup, StreamSymbol } from "@/components/brand/Wordmark";
import { Button } from "@/components/ui/Button";
import { MenuLines } from "@/components/ui/Icons";
import { cx } from "@/lib/format";
import { DESKTOP_QUERY } from "@/lib/hooks";
import { MainNav } from "./MainNav";
import { MobileMenu } from "./MobileMenu";
import s from "./SiteHeader.module.css";

type Mode = "top" | "condensed" | "hidden" | "revealed";

/**
 * Site header, handoff 3.6 and 7.3. Desktop: 88 px ivory, condensing to a
 * 64 px forest bar after 88 px of scrolling (M5d). Tablet and mobile: scrolls
 * away and returns when scrolling up.
 */
export function SiteHeader() {
  const pathname = usePathname();
  const [mode, setMode] = useState<Mode>("top");
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const lastY = useRef(0);

  useEffect(() => {
    let frame = 0;
    const desktop = window.matchMedia(DESKTOP_QUERY);
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const height = desktop.matches ? 88 : window.innerWidth < 700 ? 64 : 80;
      if (desktop.matches) setMode(y > height ? "condensed" : "top");
      else if (y <= height) setMode("top");
      else setMode(y < lastY.current - 2 ? "revealed" : y > lastY.current + 2 ? "hidden" : (m) => m);
      lastY.current = y;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    desktop.addEventListener("change", update);
    return () => {
      window.removeEventListener("scroll", onScroll);
      desktop.removeEventListener("change", update);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const closeMenu = useCallback(() => {
    setMenuOpen(false);
    menuButton.current?.focus();
  }, []);

  const tone = mode === "condensed" ? "dark" : "light";

  return (
    <div className={s.slot}>
      <header className={cx(s.header, s[mode])} data-tone={tone}>
        <Link href="/" aria-label={navigation.homeLabel} className={s.logo}>
          <Lockup label={null} className={s.wordmark} />
          <StreamSymbol width={48} className={s.symbol} />
        </Link>
        <MainNav pathname={pathname} className={s.nav} />
        <Button href={navigation.checkDates.href} size={mode === "condensed" ? 44 : 48} className={s.cta}>
          {navigation.checkDates.label}
        </Button>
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
      <MobileMenu open={menuOpen} onClose={closeMenu} pathname={pathname} />
    </div>
  );
}
