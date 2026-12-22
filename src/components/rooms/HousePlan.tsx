import { housePlan, stay } from "@/data/data-constant";
import s from "./HousePlan.module.css";

const STREAM_ROOMS = [1, 2, 3, 4, 5, 6].map((n, i) => ({ n, x: 20 + i * 112, w: 108 }));
const LONG_ROOMS = [
  { n: 7, x: 692, w: 200 },
  { n: 8, x: 896, w: 200 },
];
const GROVE_ROOMS = [9, 10, 11, 12].map((n, i) => ({ n, x: 20 + i * 122, w: 118 }));
const SHARED = [
  { key: "library", x: 508, w: 150 },
  { key: "kitchen", x: 662, w: 210 },
  { key: "welcome", x: 876, w: 220 },
] as const;

/**
 * "Where each room sits": the plan from the Stay board, also used on the
 * House page. On mobile it sits in a side-scrolling box, 720 wide (2.4).
 */
export function HousePlan({ headingId, title }: { headingId: string; title: string }) {
  const { labels } = housePlan;
  return (
    <div className={s.wrap}>
      <div className={s.head}>
        <h2 id={headingId} className={s.title}>
          {title}
        </h2>
        <ul className={s.key}>
          {housePlan.key.map((item) => (
            <li key={item.room}>
              <span className={s.swatch} style={{ background: `var(--${item.colour})` }} aria-hidden="true" />
              {item.label}
            </li>
          ))}
        </ul>
      </div>
      <div className={s.scroller} data-lenis-prevent-wheel="" role="region" aria-labelledby={headingId} tabIndex={0}>
        <svg role="img" aria-label={housePlan.description} viewBox="0 0 1312 330" className={s.svg}>
          {STREAM_ROOMS.map((r) => (
            <g key={r.n}>
              <rect x={r.x} y={110} width={r.w} height={92} fill="var(--laterite)" />
              <text x={r.x + r.w / 2} y={164} textAnchor="middle" fontSize={22} fill="var(--ivory)">
                {r.n}
              </text>
            </g>
          ))}
          {LONG_ROOMS.map((r) => (
            <g key={r.n}>
              <rect x={r.x} y={110} width={r.w} height={92} fill="var(--forest)" />
              <text x={r.x + r.w / 2} y={164} textAnchor="middle" fontSize={22} fill="var(--ivory)">
                {r.n}
              </text>
            </g>
          ))}
          {GROVE_ROOMS.map((r) => (
            <g key={r.n}>
              <rect x={r.x} y={22} width={r.w} height={84} fill="var(--clay)" />
              <text x={r.x + r.w / 2} y={72} textAnchor="middle" fontSize={22} fill="var(--charcoal)">
                {r.n}
              </text>
            </g>
          ))}
          {SHARED.map((r) => (
            <g key={r.key}>
              <rect x={r.x} y={22} width={r.w} height={84} fill="var(--ivory)" stroke="var(--charcoal)" />
              <text x={r.x + r.w / 2} y={70} textAnchor="middle" fontSize={17} fill="var(--charcoal)">
                {labels[r.key]}
              </text>
            </g>
          ))}
          <rect x={20} y={3} width={484} height={15} fill="none" stroke="var(--charcoal)" />
          <rect x={20} y={206} width={1076} height={26} fill="none" stroke="var(--charcoal)" />
          <text x={34} y={225} fontSize={16} fill="var(--charcoal)">
            {labels.veranda}
          </text>
          <path d="M0 268 H420 C450 268 440 284 470 284 H860 C890 284 880 300 910 300 H1312" fill="none" stroke="var(--laterite)" strokeWidth={5} />
          <text x={20} y={306} fontSize={17} fill="var(--charcoal)">
            {labels.stream}
          </text>
          <text x={1120} y={60} fontSize={17} fill="var(--charcoal)">
            {labels.groveSide}
          </text>
          <text x={1120} y={160} fontSize={17} fill="var(--charcoal)">
            {labels.streamSide}
          </text>
        </svg>
      </div>
      <p className={s.hint}>{stay.plan.scrollHint}</p>
    </div>
  );
}
