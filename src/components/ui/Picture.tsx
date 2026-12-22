import Image from "next/image";
import type { CSSProperties } from "react";
import { images } from "@/data/data-constant";
import type { ImageAsset, ImageId } from "@/types/content";
import { cx } from "@/lib/format";
import s from "./Picture.module.css";

interface PictureProps {
  id: ImageId;
  /** The `sizes` attribute: how wide the picture is shown at each width. */
  sizes: string;
  className?: string;
  /** Load first: only the largest picture above the fold (10.2). */
  preload?: boolean;
  /** Override the manifest focal points for this placement (9.1). */
  focal?: { desktop?: string; tablet?: string; mobile?: string };
  /** Override alt text, e.g. a room name for repeated thumbnails (9.4). Empty string for decoration. */
  alt?: string;
}

/**
 * A concept picture from the asset manifest. It fills its frame; the frame's
 * size comes from the caller's class. Limestone shows while it loads, and
 * with the alt text if it fails (10.4). No filters, borders or captions.
 */
export function Picture({ id, sizes, className, preload = false, focal, alt }: PictureProps) {
  const asset = (images as Record<ImageId, ImageAsset>)[id];
  const desktop = focal?.desktop ?? asset.focal.desktop;
  const style = {
    "--focal-d": desktop,
    "--focal-t": focal?.tablet ?? desktop,
    "--focal-m": focal?.mobile ?? asset.focal.mobile,
  } as CSSProperties;

  return (
    <span className={cx(s.frame, className)} style={style} data-picture="">
      <Image
        src={asset.src}
        alt={alt ?? asset.alt}
        fill
        sizes={sizes}
        preload={preload}
        loading={preload ? "eager" : "lazy"}
        quality={75}
        className={s.img}
        draggable={false}
      />
    </span>
  );
}
