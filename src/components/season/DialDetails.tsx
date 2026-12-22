"use client";

import Link from "next/link";
import { dial, marchOverrides } from "@/data/data-constant";
import type { Season } from "@/types/content";
import { Button } from "@/components/ui/Button";
import { bookingHref } from "@/lib/booking/url";
import { cx, formatINR } from "@/lib/format";
import type { useSeasonDial } from "./useSeasonDial";
import s from "./DialDetails.module.css";

interface DialDetailsProps {
  state: ReturnType<typeof useSeasonDial>;
  seasons: Season[];
  panelId: string;
  labelledBy: string;
  showSuggested: boolean;
  isMarch: boolean;
}

/**
 * The tab panel under the dial (5.1, 5.2). Desktop: four columns and a price
 * strip; tablet: two columns; mobile: one column. The text swaps out 150 ms,
 * then in 250 ms (M2c). The monsoon safety line always shows with monsoon (5.3).
 */
export function DialDetails({ state, seasons, panelId, labelledBy, showSuggested, isMarch }: DialDetailsProps) {
  const season = seasons[state.shown];
  const target = seasons[state.active];
  const rate = formatINR(season.rates["stream-room"]);

  return (
    <div
      id={panelId}
      role="tabpanel"
      aria-labelledby={labelledBy}
      className={cx(s.details, state.textPhase === "out" && s.out)}
    >
      <div className={s.lead}>
        <p className={s.months}>{season.months}</p>
        <h2 className={s.headline}>{season.headline}</h2>
        <p className={s.text}>{season.text}</p>
        {season.safetyNote ? (
          <p className={s.text}>
            <Link href={season.safetyNote.href} className={s.safety}>
              {season.safetyNote.text}
            </Link>
          </p>
        ) : null}
      </div>

      <div className={s.strip}>
        <span className={s.stripLabel}>{dial.strip}</span>
        <span className={s.price}>{rate}</span>
        <span className={s.suffix}>
          <span className={s.suffixWide}>{dial.stripSuffix}</span>
          <span className={s.suffixNarrow}>{dial.mobileSuffix}</span>
        </span>
        <Button href={bookingHref({ season: target.slug })} size={48} className={s.cta}>
          {dial.cta}
        </Button>
      </div>

      <div className={s.facts}>
        <div className={cx(s.fact, s.doing)}>
          <h3 className={s.label}>{dial.labels.doing}</h3>
          <ul className={s.list}>
            {season.activities.map((activity) => (
              <li key={activity.label}>
                {activity.experience ? (
                  <Link href={`/experiences/${activity.experience}`} className={s.inline}>
                    {activity.label}
                  </Link>
                ) : (
                  activity.label
                )}
                {isMarch && season.slug === "dry-season" && activity.label.toLowerCase().includes("coffee") ? (
                  <span className={s.note}>{marchOverrides.coffeeNote}</span>
                ) : null}
              </li>
            ))}
          </ul>
        </div>
        <div className={cx(s.fact, s.table)}>
          <h3 className={s.label}>{dial.labels.table}</h3>
          <p>{season.table}</p>
        </div>
        <div className={cx(s.fact, s.stream)}>
          <h3 className={s.label}>{dial.labels.stream}</h3>
          <p>{season.streamStatus}</p>
        </div>
        <div className={cx(s.fact, s.pack)}>
          <h3 className={s.label}>{dial.labels.pack}</h3>
          <p>{season.pack}</p>
        </div>
      </div>

      {showSuggested ? (
        <div className={s.more}>
          <p>{season.suggestedDates}</p>
          <ul className={s.links}>
            {season.links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={s.inline}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <p className="visually-hidden" aria-live="polite">
        {state.announce ? target.headline : ""}
      </p>
    </div>
  );
}
