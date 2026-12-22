/**
 * Timing shared by the preloader, the hero line (M1) and the scroll reveals.
 * The head script in the root layout sets html[data-intro="on"] on the first
 * page of a visit (never with reduced motion). The preloader sets "lift" and
 * dispatches INTRO_REVEAL as its curtain rises, then sets data-intro="done".
 */
export const INTRO_REVEAL = "aruvi:intro-reveal";
export const INTRO_KEY = "aruvi-intro";

declare global {
  interface Window {
    __aruviIntroRevealed?: boolean;
  }
}

export function introPlaying(): boolean {
  return document.documentElement.dataset.intro === "on" && !window.__aruviIntroRevealed;
}

/** Run `fn` once the page may show itself: now, or when the curtain lifts. */
export function whenIntroReveals(fn: () => void): () => void {
  if (!introPlaying()) {
    fn();
    return () => {};
  }
  const handler = () => fn();
  window.addEventListener(INTRO_REVEAL, handler, { once: true });
  return () => window.removeEventListener(INTRO_REVEAL, handler);
}

export function prefersReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
