import { fillPath, linePath, type StepShape } from "@/lib/stepped";
import { cx } from "@/lib/format";
import s from "./SteppedEdge.module.css";

export interface EdgeVariant {
  shape: StepShape;
  stroke: number;
}

type Colour = "ivory" | "forest" | "limestone" | "laterite" | "clay" | "charcoal";

interface SteppedEdgeProps {
  desktop: EdgeVariant;
  tablet?: EdgeVariant;
  mobile?: EdgeVariant;
  /** Colour below the line. Leave out for a line on its own. */
  fill?: Colour;
  line: Colour;
  className?: string;
}

/**
 * The signature stepped stream edge (handoff 3.5), drawn over a picture or a
 * band. At the client's request pictures now end in straight, square edges:
 * a shape with one level (or t = 0) and stroke 0 is a plain mask. Heights and line width stay fixed in pixels; only x positions stretch
 * with the width. Decorative, so hidden from screen readers.
 */
export function SteppedEdge({ desktop, tablet, mobile, fill, line, className }: SteppedEdgeProps) {
  const variants: { key: "d" | "t" | "m"; v: EdgeVariant }[] = [{ key: "d", v: desktop }];
  if (tablet) variants.push({ key: "t", v: tablet });
  if (mobile) variants.push({ key: "m", v: mobile });

  return (
    <>
      {variants.map(({ key, v }) => (
        <svg
          key={key}
          aria-hidden="true"
          focusable="false"
          viewBox={`0 0 ${v.shape.width} ${v.shape.height}`}
          preserveAspectRatio="none"
          className={cx(s.edge, s[`only-${key}-${!!tablet}-${!!mobile}`], className)}
          style={{ height: v.shape.height }}
        >
          {fill ? <path d={fillPath(v.shape)} fill={`var(--${fill})`} /> : null}
          {v.stroke > 0 ? (
          <path
            d={linePath(v.shape.levels, v.shape.t, v.shape.width)}
            fill="none"
            stroke={`var(--${line})`}
            strokeWidth={v.stroke}
            vectorEffect="non-scaling-stroke"
          />
          ) : null}
        </svg>
      ))}
    </>
  );
}
