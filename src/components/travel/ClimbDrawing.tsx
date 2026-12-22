import { travel } from "@/data/data-constant";
import s from "./ClimbDrawing.module.css";

/** Road profile from board 04: coast, ghat foot, nine hairpins, the house. */
const ROAD =
  "M0 330 H250 C290 330 292 318 330 318 H470 C500 318 500 296 524 292 L548 276 L540 258 L566 240 L558 220 L586 200 L578 180 L606 158 L600 138 L630 116 H760 C800 116 800 92 840 92 H1000 C1040 92 1040 70 1080 70 H1312";

/** Dot and label positions for the four stops, in board order. */
const STOPS = [
  { dot: [8, 330], label: [0, 276], anchor: "start" },
  { dot: [330, 318], label: [262, 262], anchor: "start" },
  { dot: [640, 116], label: [660, 56], anchor: "start" },
  { dot: [1300, 70], label: [1312, 14], anchor: "end" },
] as const;

interface Stop {
  name: string;
  note: string | null;
}

/**
 * The climb, drawn as a side view (homepage and Getting here, desktop and
 * tablet). Mobile shows the same stops as a list (3.7: one drawing per idea).
 */
export function ClimbDrawing({ className }: { className?: string }) {
  const { climb } = travel;
  const stops = climb.stops as Stop[];
  return (
    <figure className={className}>
      <svg role="img" aria-label={climb.description} viewBox="0 0 1312 380" className={s.drawing}>
        <path d={`${ROAD} V360 H0 Z`} fill="var(--limestone)" />
        <path d={ROAD} fill="none" stroke="var(--laterite)" strokeWidth={4} />
        {STOPS.map((stop, i) => (
          <g key={stops[i].name} aria-hidden="true">
            <circle cx={stop.dot[0]} cy={stop.dot[1]} r={7} fill="var(--laterite)" />
            <text x={stop.label[0]} y={stop.label[1]} textAnchor={stop.anchor} className={s.name}>
              {stops[i].name}
            </text>
            {stops[i].note ? (
              <text x={stop.label[0]} y={stop.label[1] + 24} textAnchor={stop.anchor} className={s.note}>
                {stops[i].note}
              </text>
            ) : null}
          </g>
        ))}
        <text x={664} y={250} className={s.annotation} aria-hidden="true">
          {climb.annotation[0]}
        </text>
        <text x={664} y={274} className={s.annotation} aria-hidden="true">
          {climb.annotation[1]}
        </text>
      </svg>
      <ol className={s.list}>
        {stops.map((stop) => (
          <li key={stop.name}>
            <strong>{stop.name}</strong>
            {stop.note ? <span>{stop.note}</span> : null}
          </li>
        ))}
      </ol>
    </figure>
  );
}
