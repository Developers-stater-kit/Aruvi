import type { LinkItem, TitledText } from "@/types/content";
import { TextLink } from "@/components/ui/TextLink";
import s from "./RowsPage.module.css";

interface RowsPageProps {
  title: string;
  intro: string;
  items: (TitledText & { id?: string })[];
  links?: LinkItem[];
  /** Privacy and Terms use a 64 px H1 (2.16). */
  small?: boolean;
}

/**
 * Policies board layout (2.15 to 2.17): title and intro left, titled rows right.
 * Used by Policies, Questions, Privacy and Terms.
 */
export function RowsPage({ title, intro, items, links, small = false }: RowsPageProps) {
  return (
    <section className={s.page} data-size={small ? "s" : undefined}>
      <div className={s.side}>
        <h1 className={s.title}>{title}</h1>
        <p>{intro}</p>
        {links?.length ? (
          <ul className={s.links}>
            {links.map((link) => (
              <li key={link.href}>
                <TextLink href={link.href}>{link.label}</TextLink>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
      <dl className={s.rows}>
        {items.map((item) => (
          <div key={item.title} id={item.id} className={s.row}>
            <dt className={s.name}>{item.title}</dt>
            <dd>{item.text}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
