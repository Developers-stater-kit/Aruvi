import { dial } from "@/data/data-constant";
import type { Season } from "@/types/content";
import { bookingHref } from "@/lib/booking/url";
import { formatINR } from "@/lib/format";
import s from "./SeasonFallback.module.css";

/**
 * Without JavaScript the dial cannot switch, so all four seasons are shown as
 * a simple stacked list (5.4). Rendered inside <noscript> by the dial.
 */
export function SeasonFallback({ seasons, hideClass }: { seasons: Season[]; hideClass: string }) {
  return (
    <noscript>
      <style>{`.${hideClass}{display:none}`}</style>
      <section className={s.list} aria-label={dial.tabsLabel}>
        {seasons.map((season) => (
          <article key={season.slug} className={s.item}>
            <p>{season.months}</p>
            <h2 className={s.headline}>
              {season.name}: {season.headline}
            </h2>
            <p>{season.text}</p>
            {season.safetyNote ? <a href={season.safetyNote.href}>{season.safetyNote.text}</a> : null}
            <dl className={s.facts}>
              <dt>{dial.labels.doing}</dt>
              <dd>{season.activities.map((a) => a.label).join(". ")}</dd>
              <dt>{dial.labels.table}</dt>
              <dd>{season.table}</dd>
              <dt>{dial.labels.stream}</dt>
              <dd>{season.streamStatus}</dd>
              <dt>{dial.labels.pack}</dt>
              <dd>{season.pack}</dd>
            </dl>
            <p>
              {formatINR(season.rates["stream-room"])} {dial.mobileSuffix}
            </p>
            <a className={s.cta} href={bookingHref({ season: season.slug })}>
              {dial.cta}
            </a>
          </article>
        ))}
      </section>
    </noscript>
  );
}
