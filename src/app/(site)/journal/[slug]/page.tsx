import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { articles, images, journalPage } from "@/data/data-constant";
import type { Article, ImageAsset, ImageId } from "@/types/content";
import { SteppedEdge } from "@/components/brand/SteppedEdge";
import { StoryPair } from "@/components/journal/StoryPair";
import { Picture } from "@/components/ui/Picture";
import { TextLink } from "@/components/ui/TextLink";
import s from "./article.module.css";

type Params = { slug: string };

const all = articles as Article[];
const find = (slug: string) => all.find((a) => a.slug === slug);

const EDGES = {
  desktop: { stroke: 4, shape: { width: 1440, height: 680, t: 60, levels: [[720, 560], [1440, 640]] as const } },
  mobile: { stroke: 3, shape: { width: 390, height: 380, t: 26, levels: [[200, 310], [390, 350]] as const } },
};

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return all.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const article = find((await params).slug);
  if (!article) return {};
  const picture = (images as Record<ImageId, ImageAsset>)[article.image];
  return {
    title: article.title,
    description: article.summary,
    alternates: { canonical: `/journal/${article.slug}` },
    openGraph: { type: "article", images: [{ url: picture.src, width: picture.width, height: picture.height, alt: picture.alt }] },
  };
}

/**
 * Journal article, handoff 2.13 [R]. The text does not exist yet (U4), so the
 * page shows the approved title and summary and says so. No author, no date.
 */
export default async function ArticlePage({ params }: { params: Promise<Params> }) {
  const article = find((await params).slug);
  if (!article) notFound();
  const others = all.filter((a) => a.slug !== article.slug);

  return (
    <article>
      <header className={s.head}>
        <TextLink href="/journal">{journalPage.backLabel}</TextLink>
        <h1 className={s.title}>{article.title}</h1>
        <p className={s.meta}>
          {article.season}, {article.minutes} {journalPage.readSuffix}
        </p>
      </header>
      <div className={s.lead}>
        <Picture id={article.image} sizes="100vw" preload className={s.leadPicture} />
        <SteppedEdge {...EDGES} fill="ivory" line="laterite" />
      </div>
      <div className={s.body}>
        <p className={s.summary}>{article.summary}</p>
        {article.body ? article.body.map((p) => <p key={p}>{p}</p>) : <p className={s.notWritten}>{journalPage.notWritten}</p>}
        <p className={s.pull}>{article.pullLine}</p>
        <Picture id={article.inlineImage} sizes="(max-width: 1199px) 100vw, 900px" className={s.inline} />
        <p className={s.end}>
          <TextLink href={article.related.href}>{article.related.label}</TextLink>
        </p>
      </div>
      <StoryPair stories={others} heading={journalPage.moreTitle} />
    </article>
  );
}
