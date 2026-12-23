import { getImageProps } from "next/image";
import type { CSSProperties } from "react";
import { images } from "@/data/data-constant";
import type { ImageAsset, ImageId } from "@/types/content";
import { cx } from "@/lib/format";
import s from "./Picture.module.css";

interface ArtPictureProps {
  /** Picture for tablet and desktop. */
  wide: ImageId;
  /** Its own upright file for mobile (9.2), up to 699 px. */
  narrow: ImageId;
  className?: string;
  /** Focal point on tablet, if different from desktop. */
  tabletFocal?: string;
  /** The largest picture above the fold: load it first (10.2). */
  priority?: boolean;
}

/**
 * Art-directed picture: the browser downloads only the file for its width.
 * Fills its frame like Picture.
 */
export function ArtPicture({ wide, narrow, className, tabletFocal, priority = false }: ArtPictureProps) {
  const all = images as Record<ImageId, ImageAsset>;
  const w = all[wide];
  const n = all[narrow];
  const common = { fill: true, sizes: "100vw", quality: 90 } as const;
  const { props: wideProps } = getImageProps({ ...common, src: w.src, alt: w.alt });
  const {
    props: { srcSet: narrowSet },
  } = getImageProps({ ...common, src: n.src, alt: n.alt });
  const { style: _ignored, ...imgProps } = wideProps;
  void _ignored;

  const style = {
    "--focal-d": w.focal.desktop,
    "--focal-t": tabletFocal ?? w.focal.desktop,
    "--focal-m": n.focal.mobile,
  } as CSSProperties;

  return (
    <span className={cx(s.frame, className)} style={style} data-picture="">
      <picture>
        <source media="(max-width: 699.98px)" srcSet={narrowSet} sizes="100vw" />
        <img
          {...imgProps}
          alt={w.alt}
          className={cx(s.img, s.fill)}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : undefined}
          draggable={false}
        />
      </picture>
    </span>
  );
}
