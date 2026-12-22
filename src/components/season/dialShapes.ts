import type { EdgeVariant } from "@/components/brand/SteppedEdge";

/** Season Dial stream line, handoff 3.5: one level per season, clay 2. */
export const DIAL_EDGES: { desktop: EdgeVariant; tablet: EdgeVariant; mobile: EdgeVariant } = {
  desktop: {
    stroke: 2,
    shape: { width: 1440, height: 660, t: 34, levels: [[360, 520], [720, 552], [1080, 584], [1440, 616]] },
  },
  tablet: {
    stroke: 2,
    shape: { width: 820, height: 600, t: 24, levels: [[205, 470], [410, 500], [615, 530], [820, 560]] },
  },
  mobile: {
    stroke: 2,
    shape: { width: 390, height: 440, t: 14, levels: [[97.5, 330], [195, 352], [292.5, 374], [390, 396]] },
  },
};
