"use client";

import Link from "next/link";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { navigation } from "@/data/data-constant";
import { cx } from "@/lib/format";
import s from "./MainNav.module.css";

export function isCurrent(pathname: string, href: string): boolean {
  return pathname === href || pathname.startsWith(`${href}/`);
}

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/**
 * Desktop main menu with the sliding underline (M5c): it sits under the current
 * page, slides under the hovered or focused link, and returns on leave.
 */
export function MainNav({ pathname, className }: { pathname: string; className?: string }) {
  const listRef = useRef<HTMLUListElement>(null);
  const [bar, setBar] = useState<{ left: number; width: number } | null>(null);
  const [enhanced, setEnhanced] = useState(false);
  const currentIndex = navigation.main.findIndex((item) => isCurrent(pathname, item.href));

  const moveTo = useCallback((index: number) => {
    const link = listRef.current?.querySelectorAll("a")[index];
    if (!link || index < 0) {
      setBar(null);
      return;
    }
    setBar({ left: link.offsetLeft, width: link.offsetWidth });
  }, []);

  useIsoLayoutEffect(() => {
    setEnhanced(true);
    moveTo(currentIndex);
    const onResize = () => moveTo(currentIndex);
    window.addEventListener("resize", onResize);
    document.fonts?.ready.then(onResize).catch(() => undefined);
    return () => window.removeEventListener("resize", onResize);
  }, [currentIndex, moveTo]);

  return (
    <nav aria-label="Main" className={cx(s.nav, enhanced && s.enhanced, className)}>
      <ul ref={listRef} className={s.list} onMouseLeave={() => moveTo(currentIndex)} onBlur={() => moveTo(currentIndex)}>
        {navigation.main.map((item, i) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className={s.link}
              aria-current={i === currentIndex ? "page" : undefined}
              onMouseEnter={() => moveTo(i)}
              onFocus={() => moveTo(i)}
            >
              {item.label}
            </Link>
          </li>
        ))}
        <span
          aria-hidden="true"
          className={cx(s.bar, !bar && s.barHidden)}
          style={bar ? { transform: `translateX(${bar.left}px)`, width: bar.width } : undefined}
        />
      </ul>
    </nav>
  );
}
