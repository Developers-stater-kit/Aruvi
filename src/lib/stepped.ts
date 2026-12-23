/**
 * The stepped stream line, handoff 3.5. Always flat, then a soft S-curve fall,
 * then flat again, stepping down from left to right. Each fall is one curve
 * from t before the step to t after it; its handles sit 40% of t either side
 * of the step.
 */

/** [x where the level ends, y of the level]. The last level runs to the edge. */
export type Level = readonly [number, number];

export interface StepShape {
  width: number;
  height: number;
  levels: readonly Level[];
  t: number;
}

export function linePath(levels: readonly Level[], t: number, width: number): string {
  if (levels.length === 0) return "";
  let d = `M0 ${levels[0][1]}`;
  for (let i = 0; i < levels.length - 1; i += 1) {
    const [x, y] = levels[i];
    const next = levels[i + 1][1];
    if (y === next) continue;
    // t = 0: a square corner, used to mask a picture into a plain rectangle.
    if (t <= 0) {
      d += ` H${x} V${next}`;
      continue;
    }
    const r = (n: number) => Math.round(n * 10) / 10;
    d += ` H${r(x - t)} C${r(x + 0.4 * t)} ${y} ${r(x - 0.4 * t)} ${next} ${r(x + t)} ${next}`;
  }
  return `${d} H${width}`;
}

export function fillPath(shape: StepShape): string {
  return `${linePath(shape.levels, shape.t, shape.width)} V${shape.height} H0 Z`;
}

/** The same shape with every level moved to new heights (used by M1). */
export function withHeights(shape: StepShape, heights: readonly number[]): StepShape {
  return { ...shape, levels: shape.levels.map(([x], i) => [x, heights[i] ?? heights[heights.length - 1]] as const) };
}
