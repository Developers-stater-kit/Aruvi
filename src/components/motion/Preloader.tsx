"use client";

import { useEffect, useRef } from "react";
import { site } from "@/data/data-constant";
import { Lockup } from "@/components/brand/Wordmark";
import { INTRO_KEY, INTRO_REVEAL } from "@/lib/intro";
import { linePath } from "@/lib/stepped";
import s from "./Preloader.module.css";

/** The curtain's lower edge: the stepped stream line, forest above it. */
const EDGE = { width: 1440, height: 180, t: 70, levels: [[480, 40], [960, 100], [1440, 160]] as const };
const EDGE_LINE = linePath(EDGE.levels, EDGE.t, EDGE.width);

const MIN_MS = 1900;
const MAX_MS = 4200;
const LIFT_MS = 1100;

/**
 * First visit only: the stream line draws, ARUVI and അരുവി rise, then the
 * forest curtain lifts on its stepped edge and the page arrives underneath.
 * Hidden by CSS unless the head script set html[data-intro="on"], so it never
 * shows to returning visitors, to reduced-motion users or without JavaScript.
 */
export function Preloader() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const html = document.documentElement;
    const el = root.current;
    if (html.dataset.intro !== "on" || !el) return;
    window.__aruviIntroRevealed = false;
    const started = performance.now();
    const timers: number[] = [];
    let lifted = false;

    el.dataset.state = "play";

    const lift = () => {
      if (lifted) return;
      lifted = true;
      el.dataset.state = "lift";
      html.dataset.intro = "lift";
      timers.push(
        window.setTimeout(() => {
          window.__aruviIntroRevealed = true;
          window.dispatchEvent(new Event(INTRO_REVEAL));
        }, LIFT_MS * 0.2),
        window.setTimeout(() => {
          html.dataset.intro = "done";
          el.dataset.state = "gone";
          try {
            sessionStorage.setItem(INTRO_KEY, "1");
          } catch {
            /* storage blocked: it will simply play again */
          }
        }, LIFT_MS),
      );
    };

    const ready = () => timers.push(window.setTimeout(lift, Math.max(0, MIN_MS - (performance.now() - started))));
    if (document.readyState === "complete") ready();
    else window.addEventListener("load", ready, { once: true });
    timers.push(window.setTimeout(lift, MAX_MS));

    return () => {
      window.removeEventListener("load", ready);
      timers.forEach(clearTimeout);
    };
  }, []);

  return (
    <div ref={root} className={s.preloader} aria-hidden="true">
      <div className={s.curtain}>
        <div className={s.mark}>
          <span className={s.word}>
            <Lockup label={null} className={s.lockup} />
          </span>
          <span className={s.malayalam} lang="ml">
            {site.nameMalayalam}
          </span>
        </div>
        <svg className={s.edge} viewBox={`0 0 ${EDGE.width} ${EDGE.height}`} preserveAspectRatio="none">
          <path d={`${EDGE_LINE} V0 H0 Z`} fill="var(--forest)" />
          <path d={EDGE_LINE} fill="none" stroke="var(--laterite)" strokeWidth={4} vectorEffect="non-scaling-stroke" />
        </svg>
      </div>
    </div>
  );
}
