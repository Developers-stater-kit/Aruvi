import { errorPages } from "@/data/data-constant";
import type { ImageId } from "@/types/content";
import { SteppedEdge } from "@/components/brand/SteppedEdge";
import { Button } from "@/components/ui/Button";
import { Picture } from "@/components/ui/Picture";
import s from "./NotFoundView.module.css";

const EDGES = {
  desktop: { stroke: 4, shape: { width: 1440, height: 600, t: 60, levels: [[760, 480], [1440, 560]] as const } },
  mobile: { stroke: 3, shape: { width: 390, height: 340, t: 26, levels: [[200, 280], [390, 320]] as const } },
};

/** 404, handoff 2.17. No animation. */
export function NotFoundView() {
  const page = errorPages.notFound;
  return (
    <>
      <section className={s.text}>
        <h1 className={s.title}>{page.title}</h1>
        <p>{page.text}</p>
        <div className={s.actions}>
          <Button href={page.primary.href}>{page.primary.label}</Button>
          <Button href={page.secondary.href} tone="outline-dark">
            {page.secondary.label}
          </Button>
        </div>
      </section>
      <div className={s.media}>
        <Picture id={page.image as ImageId} sizes="100vw" preload className={s.picture} />
        <SteppedEdge {...EDGES} fill="ivory" line="laterite" />
      </div>
    </>
  );
}
