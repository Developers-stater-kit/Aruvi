"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { navigation } from "@/data/data-constant";
import { Lockup } from "@/components/brand/Wordmark";
import { Button } from "@/components/ui/Button";
import { Close } from "@/components/ui/Icons";
import { cx } from "@/lib/format";
import { isCurrent } from "./MainNav";
import s from "./MobileMenu.module.css";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
  pathname: string;
}

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Full-screen forest menu for tablet and mobile (3.6, M5e). Fades in 200 ms,
 * the page behind stops scrolling, focus stays inside, Escape closes it and
 * focus returns to the menu button (Q07).
 */
export function MobileMenu({ open, onClose, pathname }: MobileMenuProps) {
  const panel = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(open);

  useEffect(() => {
    if (open) setMounted(true);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    document.body.dataset.scrollLock = "true";
    document.body.dataset.menuOpen = "true";
    const first = panel.current?.querySelector<HTMLElement>(FOCUSABLE);
    first?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab" || !panel.current) return;
      const items = Array.from(panel.current.querySelectorAll<HTMLElement>(FOCUSABLE));
      const firstItem = items[0];
      const lastItem = items[items.length - 1];
      if (event.shiftKey && document.activeElement === firstItem) {
        event.preventDefault();
        lastItem.focus();
      } else if (!event.shiftKey && document.activeElement === lastItem) {
        event.preventDefault();
        firstItem.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      delete document.body.dataset.scrollLock;
      delete document.body.dataset.menuOpen;
    };
  }, [open, onClose]);

  if (!mounted) return null;

  return (
    <div
      ref={panel}
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      data-tone="dark"
      className={cx(s.panel, open ? s.open : s.closing)}
      onAnimationEnd={() => {
        if (!open) setMounted(false);
      }}
    >
      <div className={s.top}>
        <Link href="/" aria-label={navigation.homeLabel} className={s.logo} onClick={onClose}>
          <Lockup label={null} />
        </Link>
        <button type="button" className={s.close} aria-label={navigation.closeMenu} onClick={onClose}>
          <Close />
        </button>
      </div>
      <nav aria-label="Menu" className={s.nav}>
        <ul>
          {navigation.main.map((item, i) => (
            <li key={item.href} style={{ paddingLeft: `calc(var(--margin) + ${i * 22}px)` }}>
              <Link
                href={item.href}
                className={s.item}
                aria-current={isCurrent(pathname, item.href) ? "page" : undefined}
                onClick={onClose}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <ul className={s.small}>
          {navigation.menuSmall.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className={s.smallLink}
                aria-current={isCurrent(pathname, item.href) ? "page" : undefined}
                onClick={onClose}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <div className={s.actions}>
        <Button href={navigation.checkDates.href} wide onClick={onClose}>
          {navigation.checkDates.label}
        </Button>
        <Button href={navigation.callHouse.href} tone="outline" wide onClick={onClose}>
          {navigation.callHouse.label}
        </Button>
      </div>
    </div>
  );
}
