import type { EdgeVariant } from "@/components/brand/SteppedEdge";

/** Season Dial edge: one straight line under the picture, the seasons along it. */
export const DIAL_EDGES: { desktop: EdgeVariant; tablet: EdgeVariant; mobile: EdgeVariant } = {
  desktop: {
    stroke: 2,
    shape: { width: 1440, height: 660, t: 0, levels: [[1440, 520]] },
  },
  tablet: {
    stroke: 2,
    shape: { width: 820, height: 600, t: 0, levels: [[820, 470]] },
  },
  mobile: {
    stroke: 2,
    shape: { width: 390, height: 440, t: 0, levels: [[390, 330]] },
  },
};
