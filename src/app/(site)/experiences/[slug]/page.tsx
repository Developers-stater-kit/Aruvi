import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { experiences, experiencesPage, images, site } from "@/data/data-constant";
import type { Experience, ImageAsset, ImageId } from "@/types/content";
import { SteppedEdge } from "@/components/brand/SteppedEdge";
import { Button } from "@/components/ui/Button";
import { Picture } from "@/components/ui/Picture";
import { TextLink } from "@/components/ui/TextLink";
import { bookingHref } from "@/lib/booking/url";
import { parts, todayIn } from "@/lib/dates";
import s from "./experience.module.css";

type Params = { slug: string };

const all = experiences as Experience[];
const find = (slug: string) => all.find((e) => e.slug === slug);

const CLOSING_EDGES = {
  desktop: { stroke: 4, shape: { width: 1440, height: 640, t: 60, levels: [[760, 420], [1440, 560]] as const } },
  mobile: { stroke: 3, shape: { width: 390, height: 320, t: 26, levels: [[200, 250], [390, 290]] as const } },
};

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return all.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const experience = find((await params).slug);
  if (!experience) return {};
  const picture = (images as Record<ImageId, ImageAsset>)[experience.image];
  return {
    title: experience.name,
    description: experience.intro,
    alternates: { canonical: `/experiences/${experience.slug}` },
    openGraph: { images: [{ url: picture.src, width: picture.width, height: picture.height, alt: picture.alt }] },
  };
}

/** The main button by season (2.8, button states [R]). */
function action(experience: Experience, month: number) {
  if (!experience.bookable) return { label: experiencesPage.openToAllLabel, href: "/book" };
  if (experience.months.includes(month)) {
    return { label: experiencesPage.addLabel, href: bookingHref({ extra: experience.slug }) };
  }
  return { label: experiencesPage.outOfSeasonLabel, href: "#details" };
}

/** Experience detail, handoff 2.8. */
export default async function ExperiencePage({ params }: { params: Promise<Params> }) {
  const experience = find((await params).slug);
  if (!experience) notFound();
  const month = parts(todayIn(site.timeZone)).month;
  const cta = action(experience, month);

  return (
    <>
      <section className={s.top}>
        <div className={s.lead}>
          <TextLink href="/experiences">{experiencesPage.backLabel}</TextLink>
          <div className={s.leadText}>
            <h1 className={s.title}>{experience.name}</h1>
            <p className={s.intro}>{experience.intro}</p>
            <div className={s.actions}>
              <Button href={cta.href}>{cta.label}</Button>
              <span>{experience.priceNote}</span>
            </div>
            {experience.weatherRule ? <p className={s.rule}>{experience.weatherRule}</p> : null}
          </div>
        </div>
        <Picture
          id={experience.image}
          sizes="(max-width: 699px) 100vw, (max-width: 1199px) 50vw, 736px"
          preload
          focal={{ desktop: "60% 50%" }}
          className={s.picture}
        />
      </section>

      <section className={s.body}>
        <div>
          <h2 className={s.h2}>{experience.stepsHeading}</h2>
          <ol>
            {experience.steps.map((step) => (
              <li key={step.text} className={s.step}>
                <span className={s.time}>{step.time ?? ""}</span>
                <span>{step.text}</span>
              </li>
            ))}
          </ol>
        </div>
        <div id="details" className={s.details}>
          <h2 className={s.h2}>{experiencesPage.detailsHeading}</h2>
          <dl>
            {experience.details.map((d) => (
              <div key={d.label} className={s.detail}>
                <dt>{d.label}</dt>
                <dd>{d.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className={s.closing} aria-label={experience.closingLine}>
        <div className={s.closingMedia}>
          <Picture id={experience.closingImage} sizes="100vw" focal={{ desktop: "50% 45%" }} className={s.closingPicture} />
          <SteppedEdge {...CLOSING_EDGES} fill="ivory" line="laterite" />
        </div>
        <p className={s.closingLine}>{experience.closingLine}</p>
      </section>
    </>
  );
}
