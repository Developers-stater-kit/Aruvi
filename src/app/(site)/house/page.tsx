import type { Metadata } from "next";
import { house } from "@/data/data-constant";
import type { ImageId } from "@/types/content";
import { SteppedEdge } from "@/components/brand/SteppedEdge";
import { HousePlan } from "@/components/rooms/HousePlan";
import { Picture } from "@/components/ui/Picture";
import { TextLink } from "@/components/ui/TextLink";
import s from "./house.module.css";

export const metadata: Metadata = {
  title: "The House",
  description: house.hero.text,
  alternates: { canonical: "/house" },
};

const HERO_EDGES = {
  desktop: { stroke: 2, shape: { width: 1440, height: 960, t: 60, levels: [[560, 620], [1010, 740], [1440, 810]] as const } },
  mobile: { stroke: 2, shape: { width: 390, height: 420, t: 26, levels: [[200, 350], [390, 390]] as const } },
};

/** The House, handoff 2.10. */
export default function HousePage() {
  const { hero, materials, host } = house;
  return (
    <>
      <section className={s.hero} data-tone="dark">
        <div className={s.media}>
          <Picture id={hero.image as ImageId} sizes="100vw" preload focal={{ desktop: "50% 50%", mobile: "30% 50%" }} className={s.picture} />
          <SteppedEdge desktop={HERO_EDGES.desktop} mobile={HERO_EDGES.mobile} fill="forest" line="clay" className={s.edge} />
        </div>
        <h1 className={s.title}>{hero.title}</h1>
        <p className={s.side}>{hero.text}</p>
      </section>

      <section className={s.materials} aria-labelledby="materials-title">
        <Picture id={materials.image as ImageId} sizes="(max-width: 699px) 100vw, 45vw" focal={{ desktop: "90% 50%" }} className={s.wall} />
        <div className={s.materialsText}>
          <h2 id="materials-title" className={s.h2}>
            {materials.title}
          </h2>
          <dl>
            {materials.items.map((item) => (
              <div key={item.name} className={s.material}>
                <dt>{item.name}</dt>
                <dd>{item.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className={s.plan}>
        <HousePlan headingId="house-plan" title={house.planTitle} />
      </section>

      <section className={s.host} aria-labelledby="host-title">
        <span className={s.level} aria-hidden="true" />
        <Picture id={host.image as ImageId} sizes="(max-width: 1199px) 100vw, 940px" className={s.hostPicture} />
        <div className={s.hostText}>
          <h2 id="host-title" className={s.h2}>
            {host.title}
          </h2>
          {host.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <div className={s.links}>
            {house.links.map((link) => (
              <TextLink key={link.href} href={link.href}>
                {link.label}
              </TextLink>
            ))}
          </div>
        </div>
        <div className={s.notes}>
          {host.notes.map((note) => (
            <p key={note.title}>
              <strong>{note.title}</strong> {note.text}
            </p>
          ))}
        </div>
      </section>
    </>
  );
}
