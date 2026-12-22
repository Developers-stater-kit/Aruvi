"use client";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { prefersReducedMotion } from "@/lib/intro";

let lenis: Lenis | null = null;

/** The running smooth scroller, if any (none on touch-only use or reduced motion). */
export function getLenis(): Lenis | null {
  return lenis;
}

/**
 * Eased wheel scrolling with Lenis. Touch keeps the phone's own scrolling.
 * Stops while the menu or the intro holds the page, and never runs for
 * reduced-motion users. Elements marked data-lenis-prevent scroll natively.
 */
export function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const instance = new Lenis({
      autoRaf: true,
      lerp: 0.085,
      smoothWheel: true,
      anchors: { offset: -96 },
      allowNestedScroll: true,
    });
    lenis = instance;

    const html = document.documentElement;
    const sync = () => {
      const held = document.body.hasAttribute("data-scroll-lock") || html.dataset.intro === "on";
      if (held) instance.stop();
      else instance.start();
    };
    const observer = new MutationObserver(sync);
    observer.observe(document.body, { attributes: true, attributeFilter: ["data-scroll-lock"] });
    observer.observe(html, { attributes: true, attributeFilter: ["data-intro"] });
    sync();

    return () => {
      observer.disconnect();
      instance.destroy();
      lenis = null;
    };
  }, []);

  // A new page starts at the top, unless the address points into it.
  useEffect(() => {
    if (!window.location.hash) lenis?.scrollTo(0, { immediate: true, force: true });
  }, [pathname]);

  return null;
}
