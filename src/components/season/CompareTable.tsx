import { seasons, seasonsPage } from "@/data/data-constant";
import type { Season } from "@/types/content";
import { formatINR } from "@/lib/format";
import s from "./CompareTable.module.css";

type CompareKey = keyof Season["compare"];

/**
 * "Which one is yours?" (2.6, section 3). Desktop and tablet: a table.
 * Mobile [R]: one block per season with four short rows and the rate.
 */
export function CompareTable() {
  const all = seasons as Season[];
  const { compare } = seasonsPage;
  const rows = compare.rows as { key: CompareKey; label: string }[];
  return (
    <section className={s.section} aria-labelledby="compare-title">
      <h2 id="compare-title" className={s.title}>
        {compare.title}
      </h2>
      <table className={s.table}>
        <thead>
          <tr>
            <td />
            {all.map((season) => (
              <th key={season.slug} scope="col">
                {season.name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.key}>
              <th scope="row">{row.label}</th>
              {all.map((season) => (
                <td key={season.slug}>{season.compare[row.key]}</td>
              ))}
            </tr>
          ))}
          <tr>
            <th scope="row">{compare.rateRow}</th>
            {all.map((season) => (
              <td key={season.slug}>{formatINR(season.rates["stream-room"])}</td>
            ))}
          </tr>
        </tbody>
      </table>
      <div className={s.blocks}>
        {all.map((season) => (
          <div key={season.slug} className={s.block}>
            <h3 className={s.blockTitle}>{season.name}</h3>
            <dl>
              {rows.map((row) => (
                <div key={row.key} className={s.row}>
                  <dt>{row.label}</dt>
                  <dd>{season.compare[row.key]}</dd>
                </div>
              ))}
              <div className={s.row}>
                <dt>{compare.rateRow}</dt>
                <dd>{formatINR(season.rates["stream-room"])}</dd>
              </div>
            </dl>
          </div>
        ))}
      </div>
    </section>
  );
}
