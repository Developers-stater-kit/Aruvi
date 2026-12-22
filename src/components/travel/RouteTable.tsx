import { travel } from "@/data/data-constant";
import type { Route } from "@/types/content";
import s from "./RouteTable.module.css";

/** Routes from five starting points (2.11). All figures are estimates [U]. */
export function RouteTable() {
  const { headings, note } = travel.routes;
  const items = travel.routes.items as Route[];
  return (
    <section className={s.section} aria-label="Routes">
      <table className={s.table}>
        <thead>
          <tr>
            <th scope="col">{headings.from}</th>
            <th scope="col">{headings.distance}</th>
            <th scope="col">{headings.time}</th>
            <th scope="col">{headings.road}</th>
          </tr>
        </thead>
        <tbody>
          {items.map((route) => (
            <tr key={route.from}>
              <th scope="row">{route.from}</th>
              <td>{route.distance}</td>
              <td>{route.time}</td>
              <td>{route.road}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className={s.blocks}>
        {items.map((route) => (
          <div key={route.from} className={s.block}>
            <h3 className={s.from}>{route.from}</h3>
            <dl>
              <div>
                <dt>{headings.distance}</dt>
                <dd>{route.distance}</dd>
              </div>
              <div>
                <dt>{headings.time}</dt>
                <dd>{route.time}</dd>
              </div>
              <div>
                <dt>{headings.road}</dt>
                <dd>{route.road}</dd>
              </div>
            </dl>
          </div>
        ))}
      </div>
      <p className={s.note}>{note}</p>
    </section>
  );
}
