import { roomPage } from "@/data/data-constant";
import s from "./RoomBody.module.css";

/** Stream Room floor plan from the RoomDetail board. Indicative drawing. */
export function FloorPlan() {
  const { floorPlan } = roomPage;
  return (
    <div>
      <h2 className={s.h2}>{floorPlan.title}</h2>
      <svg role="img" aria-label={floorPlan.description} viewBox="0 0 390 420" className={s.plan} fontSize={16} fill="var(--charcoal)">
        <rect x="0" y="0" width="390" height="420" fill="var(--limestone)" />
        <rect x="40" y="30" width="310" height="240" fill="var(--ivory)" stroke="var(--charcoal)" strokeWidth="8" />
        <path d="M40 105 H200 M250 105 H350" stroke="var(--charcoal)" strokeWidth="6" />
        <text x="56" y="74">{floorPlan.labels.shower}</text>
        <rect x="135" y="112" width="110" height="96" fill="var(--laterite)" />
        <text x="190" y="165" textAnchor="middle" fill="var(--ivory)">
          {floorPlan.labels.bed}
        </text>
        <rect x="286" y="206" width="36" height="36" fill="var(--clay)" />
        <path d="M70 270 H320" stroke="var(--limestone)" strokeWidth="10" />
        <path d="M70 270 v26 M82 270 v26 M308 270 v26 M320 270 v26" stroke="var(--laterite)" strokeWidth="4" />
        <rect x="40" y="274" width="310" height="62" fill="none" stroke="var(--charcoal)" strokeWidth="1.5" />
        <text x="195" y="318" textAnchor="middle">
          {floorPlan.labels.veranda}
        </text>
        <path d="M0 366 H150 C180 366 175 384 205 384 H390" fill="none" stroke="var(--laterite)" strokeWidth="5" />
        <text x="20" y="404">{floorPlan.labels.stream}</text>
      </svg>
      <p className={s.planNote}>{floorPlan.note}</p>
    </div>
  );
}
