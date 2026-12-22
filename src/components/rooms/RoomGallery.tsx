"use client";

import Image from "next/image";
import { ViewTransition, useRef, useState, type PointerEvent } from "react";
import { images, roomPage } from "@/data/data-constant";
import type { ImageAsset, ImageId, Room } from "@/types/content";
import { SteppedEdge } from "@/components/brand/SteppedEdge";
import { ArrowLeft, ArrowRight } from "@/components/ui/Icons";
import { cx } from "@/lib/format";
import s from "./RoomGallery.module.css";

const assets = images as Record<ImageId, ImageAsset>;
const SWIPE_MIN = 50;

const EDGES = {
  desktop: { stroke: 4, shape: { width: 1440, height: 760, t: 60, levels: [[700, 640], [1440, 735]] as const } },
  /* [R] tablet: 820 x 560 picture, one step. */
  tablet: { stroke: 4, shape: { width: 820, height: 580, t: 46, levels: [[420, 480], [820, 545]] as const } },
  mobile: { stroke: 3, shape: { width: 390, height: 500, t: 26, levels: [[210, 420], [390, 460]] as const } },
};

/**
 * Room gallery, M4: four pictures cross-fade in 400 ms. Arrows, thumbnails,
 * swipe on touch (the picture follows the finger and settles in 250 ms).
 * The stage shares its name with the room card, so the card grows into it (M3).
 */
export function RoomGallery({ room }: { room: Room }) {
  const [index, setIndex] = useState(0);
  const [drag, setDrag] = useState(0);
  const start = useRef<{ x: number; y: number; id: number; horizontal: boolean | null } | null>(null);
  const count = room.gallery.length;
  const { gallery: labels } = roomPage;
  const go = (next: number) => setIndex((next + count) % count);

  const pointer = {
    onPointerDown: (e: PointerEvent<HTMLDivElement>) => {
      if (e.pointerType === "mouse") return;
      start.current = { x: e.clientX, y: e.clientY, id: e.pointerId, horizontal: null };
    },
    onPointerMove: (e: PointerEvent<HTMLDivElement>) => {
      const st = start.current;
      if (!st || st.id !== e.pointerId) return;
      const dx = e.clientX - st.x;
      const dy = e.clientY - st.y;
      if (st.horizontal === null && Math.abs(dx) + Math.abs(dy) > 8) st.horizontal = Math.abs(dx) > Math.abs(dy);
      if (st.horizontal) setDrag(dx);
    },
    onPointerUp: (e: PointerEvent<HTMLDivElement>) => {
      const st = start.current;
      start.current = null;
      if (!st || st.id !== e.pointerId) return;
      const dx = e.clientX - st.x;
      if (st.horizontal && Math.abs(dx) > SWIPE_MIN) go(index + (dx < 0 ? 1 : -1));
      setDrag(0);
    },
    onPointerCancel: () => {
      start.current = null;
      setDrag(0);
    },
  };

  const current = room.gallery[index];

  return (
    <section className={s.gallery} data-motion-skip="" aria-label={`${room.name} pictures`}>
      <ViewTransition name={`room-${room.slug}`} share="room-morph" default="none">
        <div className={s.stage} {...pointer}>
          {room.gallery.map((item, i) => {
            const asset = assets[item.image];
            const on = i === index;
            return (
              <Image
                key={item.image}
                src={asset.src}
                alt={on ? asset.alt : ""}
                aria-hidden={on ? undefined : true}
                fill
                sizes="100vw"
                quality={75}
                preload={i === 0}
                loading={i === 0 ? "eager" : "lazy"}
                draggable={false}
                className={cx(s.picture, on && s.on, on && drag !== 0 && s.dragging)}
                style={on && drag !== 0 ? { transform: `translateX(${drag}px)` } : undefined}
              />
            );
          })}
          <SteppedEdge {...EDGES} fill="ivory" line="laterite" />
        </div>
      </ViewTransition>

      <div className={s.arrows}>
        <button type="button" className={s.arrow} aria-label={labels.previous} onClick={() => go(index - 1)}>
          <ArrowLeft />
        </button>
        <button type="button" className={s.arrow} aria-label={labels.next} onClick={() => go(index + 1)}>
          <ArrowRight />
        </button>
      </div>

      <h1 className={s.title}>{room.name}</h1>

      <div className={s.thumbs}>
        <p className={s.counter} aria-live="polite">
          {index + 1} {labels.of} {count}
          <span className={s.caption}>, {current.caption}</span>
        </p>
        {room.gallery.map((item, i) => (
          <button
            key={item.image}
            type="button"
            className={cx(s.thumb, i === index && s.thumbOn)}
            aria-label={`${labels.show} ${i + 1}, ${item.caption}`}
            aria-pressed={i === index}
            onClick={() => setIndex(i)}
          >
            <Image src={assets[item.image].src} alt="" width={132} height={88} sizes="132px" quality={70} className={s.thumbImg} />
          </button>
        ))}
      </div>
    </section>
  );
}
