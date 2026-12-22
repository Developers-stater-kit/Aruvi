import Link from "next/link";
import { journalPage } from "@/data/data-constant";
import type { Article } from "@/types/content";
import { Picture } from "@/components/ui/Picture";
import { cx } from "@/lib/format";
import s from "./StoryCard.module.css";

export type StoryLayout = "lead" | "pairFirst" | "pairSecond";

const SIZES: Record<StoryLayout, string> = {
  lead: "(max-width: 1199px) 100vw, 900px",
  pairFirst: "(max-width: 699px) 100vw, 55vw",
  pairSecond: "(max-width: 699px) 100vw, 40vw",
};

/** A journal story card, in the three positions of the index (2.12). */
export function StoryCard({ article, layout, as: Heading = "h2" }: { article: Article; layout: StoryLayout; as?: "h2" | "h3" }) {
  return (
    <article className={cx(s.card, s[layout])}>
      <Link href={`/journal/${article.slug}`} className={s.link}>
        <Picture
          id={article.image}
          sizes={SIZES[layout]}
          preload={layout === "lead"}
          focal={layout === "pairSecond" ? { desktop: "90% 50%" } : undefined}
          className={s.picture}
          alt=""
        />
        <span className={s.text}>
          <Heading className={s.title}>{article.title}</Heading>
          <span className={s.summary}>{article.summary}</span>
          <span className={s.meta}>
            {article.season}, {article.minutes} {journalPage.readSuffix}
          </span>
        </span>
      </Link>
    </article>
  );
}
