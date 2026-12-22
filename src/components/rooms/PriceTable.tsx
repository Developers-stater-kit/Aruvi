import { rooms, seasons, stay } from "@/data/data-constant";
import type { Room, Season } from "@/types/content";
import { Button } from "@/components/ui/Button";
import { formatINR } from "@/lib/format";
import s from "./PriceTable.module.css";

/**
 * "Price by season" (2.4, section 6). Desktop and tablet: one table, five
 * columns. Mobile [R]: three small tables, one per room, four rows each.
 */
export function PriceTable() {
  const allRooms = rooms as Room[];
  const allSeasons = seasons as Season[];
  const { prices } = stay;
  return (
    <section className={s.section} aria-labelledby="price-title">
      <h2 id="price-title" className={s.title}>
        {prices.title}
      </h2>
      <table className={s.table}>
        <thead>
          <tr>
            <th scope="col">{prices.corner}</th>
            {allSeasons.map((season) => (
              <th key={season.slug} scope="col" className={s.num}>
                {season.name}
                <br />
                <span className={s.months}>{season.months}</span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {allRooms.map((room) => (
            <tr key={room.slug}>
              <th scope="row">{room.name}</th>
              {allSeasons.map((season) => (
                <td key={season.slug} className={s.num}>
                  {formatINR(season.rates[room.slug])}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <div className={s.small}>
        {allRooms.map((room) => (
          <table key={room.slug} className={s.table}>
            <caption className={s.caption}>{room.name}</caption>
            <tbody>
              {allSeasons.map((season) => (
                <tr key={season.slug}>
                  <th scope="row">{season.name}</th>
                  <td className={s.num}>{formatINR(season.rates[room.slug])}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ))}
      </div>
      <div className={s.foot}>
        <p>{prices.note}</p>
        <Button href="/book">{prices.cta}</Button>
      </div>
    </section>
  );
}
