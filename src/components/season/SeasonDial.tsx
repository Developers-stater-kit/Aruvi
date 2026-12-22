"use client";

import Image from "next/image";
import { useCallback, useEffect, useId, type CSSProperties } from "react";
import { dial, images } from "@/data/data-constant";
import type { ImageAsset, ImageId, Season, SeasonSlug } from "@/types/content";
import { SteppedEdge } from "@/components/brand/SteppedEdge";
import { cx } from "@/lib/format";
import { DialDetails } from "./DialDetails";
import { SeasonFallback } from "./SeasonFallback";
import { DIAL_EDGES } from "./dialShapes";
import { useSeasonDial } from "./useSeasonDial";
import s from "./SeasonDial.module.css";

interface SeasonDialProps {
  seasons: Season[];
  start: SeasonSlug;
  /** On /seasons the address follows the dial without adding Back steps (5.4). */
  updatesUrl?: boolean;
  /** Suggested dates and related pages, shown on /seasons only (5.2). */
  showSuggested?: boolean;
  isMarch?: boolean;
}

const assets = images as Record<ImageId, ImageAsset>;

/**
 * The Season Dial, handoff section 5 and movement M2. One component with one
 * source of data, used on the homepage and on /seasons.
 */
export function SeasonDial({ seasons, start, updatesUrl = false, showSuggested = false, isMarch = false }: SeasonDialProps) {
  const id = useId();
  const startIndex = Math.max(0, seasons.findIndex((x) => x.slug === start));

  const onChange = useCallback(
    (index: number) => {
      if (!updatesUrl) return;
      const url = new URL(window.location.href);
      url.searchParams.set("season", seasons[index].slug);
      window.history.replaceState(window.history.state, "", url);
    },
    [seasons, updatesUrl],
  );

  const dialState = useSeasonDial(seasons.length, startIndex, onChange);
  const { active, picture, markLoaded, select, jump, onKeyDown, pointer, tabs } = dialState;

  // On /seasons the `season` parameter wins over the date (5.4). Read in the
  // browser so the page itself can stay static.
  useEffect(() => {
    if (!updatesUrl) return;
    const param = new URLSearchParams(window.location.search).get("season");
    const index = seasons.findIndex((x) => x.slug === param);
    if (index >= 0 && index !== startIndex) jump(index);
  }, [updatesUrl, seasons, startIndex, jump]);
  const tabId = (i: number) => `${id}-tab-${i}`;
  const panelId = `${id}-panel`;

  return (
    <>
    <SeasonFallback seasons={seasons} hideClass={s.dial} />
    <section className={s.dial} data-motion-skip="" aria-label={dial.tabsLabel} style={{ "--i": active } as CSSProperties}>
      <div className={s.stage}>
        <div className={s.pictures} {...pointer}>
          {seasons.map((season, i) => {
            const asset = assets[season.image];
            return (
              <Image
                key={season.slug}
                src={asset.src}
                alt={i === picture ? asset.alt : ""}
                aria-hidden={i === picture ? undefined : true}
                fill
                sizes="100vw"
                quality={75}
                loading="lazy"
                draggable={false}
                className={cx(s.picture, i === picture && s.pictureOn)}
                onLoad={() => markLoaded(i)}
              />
            );
          })}
          <SteppedEdge {...DIAL_EDGES} fill="ivory" line="clay" />
        </div>
        <span className={s.marker} aria-hidden="true" />
        <div role="tablist" aria-label={dial.tabsLabel} className={s.tabs}>
          {seasons.map((season, i) => (
            <button
              key={season.slug}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              id={tabId(i)}
              type="button"
              role="tab"
              aria-selected={i === active}
              aria-controls={panelId}
              tabIndex={i === active ? 0 : -1}
              className={cx(s.tab, i === active && s.tabOn)}
              style={{ "--n": i } as CSSProperties}
              onClick={() => select(i)}
              onKeyDown={onKeyDown}
            >
              <span className={s.tabName}>{season.name}</span>
              <span className={s.tabMonths}>{season.months}</span>
            </button>
          ))}
        </div>
      </div>
      <DialDetails
        state={dialState}
        seasons={seasons}
        panelId={panelId}
        labelledBy={tabId(active)}
        showSuggested={showSuggested}
        isMarch={isMarch}
      />
    </section>
    </>
  );
}
