"use client";

import { useEffect, useRef } from "react";
import { fillPath, linePath, withHeights, type StepShape } from "@/lib/stepped";
import { easeStop } from "@/lib/easing";
import { introPlaying, whenIntroReveals } from "@/lib/intro";
import { cx } from "@/lib/format";
import edge from "@/components/brand/SteppedEdge.module.css";
import s from "./Hero.module.css";

interface HeroVariant {
  key: "d" | "t" | "m";
  shape: StepShape;
  stroke: number;
  /** M1 start heights, one per level (4.2). */
  from: number[];
  duration: number;
}

/** Hero stream line along the bottom of the picture. M1: it rises from below. [R] */
const VARIANTS: HeroVariant[] = [
  {
    key: "d",
    stroke: 4,
    shape: { width: 1440, height: 190, t: 60, levels: [[560, 80], [1000, 118], [1440, 150]] },
    from: [192, 192, 192],
    duration: 1500,
  },
  {
    key: "t",
    stroke: 4,
    shape: { width: 820, height: 140, t: 46, levels: [[480, 70], [820, 116]] },
    from: [142, 142],
    duration: 1300,
  },
  {
    key: "m",
    stroke: 3,
    shape: { width: 390, height: 90, t: 26, levels: [[230, 42], [390, 72]] },
    from: [92, 92],
    duration: 1000,
  },
];

const SESSION_KEY = "aruvi-reveal";

/**
 * The hero's stepped edge and M1: on the first homepage load of a visit the
 * line rises from the bottom into its place once the intro curtain has
 * lifted and the picture is ready. Decided before paint by the script in the root layout.
 */
export function HeroEdge() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const html = document.documentElement;
    if (html.dataset.reveal !== "pending") return;
    const container = root.current;
    const img = container?.parentElement?.querySelector("img");
    let frame = 0;
    let cancelled = false;
    const introWasShown = introPlaying();

    const finish = () => {
      html.dataset.reveal = "done";
      try {
        sessionStorage.setItem(SESSION_KEY, "1");
      } catch {
        /* storage blocked */
      }
    };

    const run = () => {
      if (cancelled || html.dataset.reveal !== "pending" || !container) return;
      html.dataset.reveal = "running";
      const mobile = window.matchMedia("(max-width: 699.98px)").matches;
      const tablet = !mobile && window.matchMedia("(max-width: 1199.98px)").matches;
      const variant = VARIANTS[mobile ? 2 : tablet ? 1 : 0];
      const svg = container.querySelector<SVGSVGElement>(`[data-variant="${variant.key}"]`);
      const [fillEl, lineEl] = Array.from(svg?.querySelectorAll<SVGPathElement>("[data-start]") ?? []);
      const to = variant.shape.levels.map(([, y]) => y);
      const start = performance.now();
      const step = (now: number) => {
        const p = easeStop(Math.min(1, Math.max(0, (now - start) / variant.duration)));
        const heights = to.map((y, i) => variant.from[i] + (y - variant.from[i]) * p);
        const shape = withHeights(variant.shape, heights);
        fillEl?.setAttribute("d", fillPath(shape));
        lineEl?.setAttribute("d", linePath(shape.levels, shape.t, shape.width));
        if (p < 1 && !cancelled) frame = requestAnimationFrame(step);
        else finish();
      };
      frame = requestAnimationFrame(step);
    };

    // Start once the intro curtain lifts (at once if there is no intro) and the
    // picture is ready; if the picture takes over 1 second more, skip M1.
    let giveUp = 0;
    const stopIntro = whenIntroReveals(() => {
      if (img && img.complete && img.naturalWidth > 0) {
        window.setTimeout(run, introWasShown ? 350 : 0);
        return;
      }
      img?.addEventListener("load", run, { once: true });
      giveUp = window.setTimeout(() => {
        if (html.dataset.reveal === "pending") html.dataset.reveal = "skip";
      }, 1000);
    });
    const onMotion = (event: MediaQueryListEvent) => {
      if (event.matches) {
        cancelled = true;
        finish();
      }
    };
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    motion.addEventListener("change", onMotion);

    return () => {
      cancelled = true;
      stopIntro();
      clearTimeout(giveUp);
      cancelAnimationFrame(frame);
      img?.removeEventListener("load", run);
      motion.removeEventListener("change", onMotion);
      if (html.dataset.reveal === "running") finish();
    };
  }, []);

  return (
    <div ref={root} className={s.edges} aria-hidden="true">
      {VARIANTS.map((v) => {
        const start = withHeights(v.shape, v.from);
        return (
          <svg
            key={v.key}
            data-variant={v.key}
            viewBox={`0 0 ${v.shape.width} ${v.shape.height}`}
            preserveAspectRatio="none"
            focusable="false"
            className={cx(edge.edge, edge[`only-${v.key}-true-true`])}
            style={{ height: v.shape.height }}
          >
            <g className={s.finalEdge}>
              <path d={fillPath(v.shape)} fill="var(--ivory)" />
              <path d={linePath(v.shape.levels, v.shape.t, v.shape.width)} fill="none" stroke="var(--laterite)" strokeWidth={v.stroke} vectorEffect="non-scaling-stroke" />
            </g>
            <g className={s.startEdge}>
              <path data-start="" d={fillPath(start)} fill="var(--ivory)" />
              <path data-start="" d={linePath(start.levels, start.t, start.width)} fill="none" stroke="var(--laterite)" strokeWidth={v.stroke} vectorEffect="non-scaling-stroke" />
            </g>
          </svg>
        );
      })}
    </div>
  );
}
