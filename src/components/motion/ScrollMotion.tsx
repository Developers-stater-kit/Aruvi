"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { introPlaying, prefersReducedMotion, whenIntroReveals } from "@/lib/intro";
import { getLenis } from "./SmoothScroll";

/** What reveals, in priority order. Pictures carry data-picture (Picture, ArtPicture). */
const TITLE = "h1, h2, h3";
const TEXT = "p, li, dt, dd, table, [data-btn]";
const PICTURE = "[data-picture]";
const SKIP = "[data-motion-skip], nav, [role=dialog], [aria-hidden=true]";
/** Pictures at least this tall drift slower than the page. */
const PARALLAX_MIN_H = 320;
const STAGGER_MS = 85;
/** An element arrives when its top passes this share of the window height. */
const REVEAL_LINE = 0.88;

type Kind = "title" | "text" | "picture";

function kindOf(el: Element): Kind | null {
  if (el.matches(PICTURE)) return "picture";
  if (el.matches(TITLE)) return "title";
  if (el.matches(TEXT)) return "text";
  return null;
}

/** Targets in reading order, without ones already moving with a parent. */
function collect(scope: Element): HTMLElement[] {
  const all = Array.from(scope.querySelectorAll<HTMLElement>(`${PICTURE}, ${TITLE}, ${TEXT}`));
  return all.filter((el) => {
    if (el.closest(SKIP)) return false;
    // The homepage hero picture has its own entrance (Hero.module.css).
    if (el.matches(PICTURE)) return !el.closest("[data-hero]");
    const parent = el.parentElement?.closest(`${TITLE}, ${TEXT}`);
    return !parent || !scope.contains(parent);
  });
}

function inView(el: Element): boolean {
  const r = el.getBoundingClientRect();
  return r.bottom > 0 && r.top < window.innerHeight && r.width > 0;
}

function hide(el: HTMLElement, kind: Kind) {
  el.classList.add("rv", `rv-${kind}`);
}

function show(el: HTMLElement, delay: number) {
  el.style.setProperty("--rv-delay", `${delay}ms`);
  el.classList.add("rv-in");
  // Hand the element back to its own styles once it has arrived.
  window.setTimeout(() => {
    el.classList.remove("rv", "rv-title", "rv-text", "rv-picture", "rv-in");
    el.style.removeProperty("--rv-delay");
  }, delay + 1700);
}

/**
 * Scroll reveals and picture parallax for the site pages. Headings rise out
 * of a mask, text lifts in, pictures open upward from a clip; large pictures
 * then drift a little slower than the page. Nothing happens with reduced
 * motion, and nothing above the fold is hidden after the page has painted.
 */
export function ScrollMotion() {
  const pathname = usePathname();

  useEffect(() => {
    if (prefersReducedMotion() || pathname.startsWith("/book")) return;
    const scope = document.querySelector("main");
    if (!scope) return;

    const firstLoad = introPlaying();
    const targets = collect(scope);
    const waiting = new Set<HTMLElement>();
    const aboveFold: HTMLElement[] = [];

    for (const el of targets) {
      const kind = kindOf(el);
      // Not laid out at this width (e.g. a phone-only list): leave it alone.
      if (!kind || !el.getClientRects().length) continue;
      if (inView(el)) {
        // Under the intro curtain the first screen can wait for the lift;
        // otherwise it is already on screen and stays put.
        if (firstLoad) {
          hide(el, kind);
          aboveFold.push(el);
        }
        continue;
      }
      hide(el, kind);
      waiting.add(el);
    }

    const stopIntro = whenIntroReveals(() => aboveFold.forEach((el, i) => show(el, 250 + Math.min(i, 10) * STAGGER_MS)));

    // Positions are read from bounding boxes on each scroll frame. Not an
    // IntersectionObserver: Chromium applies a target's own clip-path, so a
    // fully clipped heading or picture would never be reported as visible.
    // Anything above the line also arrives, e.g. after jumping to an anchor.
    const reveal = (vh: number) => {
      if (!waiting.size) return;
      const line = vh * REVEAL_LINE;
      const arriving: { el: HTMLElement; top: number }[] = [];
      waiting.forEach((el) => {
        const top = el.getBoundingClientRect().top;
        if (top < line) arriving.push({ el, top });
      });
      arriving.sort((a, b) => a.top - b.top);
      arriving.forEach(({ el }, i) => {
        waiting.delete(el);
        show(el, Math.min(i, 8) * STAGGER_MS);
      });
    };

    // Parallax on large pictures.
    const frames = targets.filter((el) => el.matches(PICTURE) && el.getBoundingClientRect().height >= PARALLAX_MIN_H);
    frames.forEach((el) => el.classList.add("px"));

    let frame = 0;
    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      reveal(vh);
      frames.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.bottom < 0 || r.top > vh) return;
        const progress = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)));
        el.style.setProperty("--px", `${((0.5 - progress) * r.height * 0.09).toFixed(1)}px`);
      });
    };
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    const lenis = getLenis();
    const offLenis = lenis?.on("scroll", schedule);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    schedule();

    return () => {
      stopIntro();
      offLenis?.();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
      // Leave nothing hidden behind on the page being left.
      targets.forEach((el) => el.classList.remove("rv", "rv-title", "rv-text", "rv-picture", "rv-in"));
      frames.forEach((el) => {
        el.classList.remove("px");
        el.style.removeProperty("--px");
      });
    };
  }, [pathname]);

  return null;
}
