"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { useMemo, useState } from "react";
import { cn } from "@/lib/utils";
import {
  BrandSeal,
  ScentMoodTile,
} from "@/components/sensorial";
import Reveal from "@/components/motion/reveal";
import type { Image as ProductImage } from "@/lib/shopify/types";

type Props = {
  images: ProductImage[];
  credentialBadge?: string;
  /** Used to switch to a ScentMoodTile fallback when imagery is unavailable. */
  productHandle: string;
  productTitle: string;
  /** When true, render the oil variant (mood tile + brand seal + notes panel). */
  isOil: boolean;
  /** Optional scent notes — only used in the oil variant for the third pane. */
  scentNotes?: {
    top: string[];
    heart: string[];
    base: string[];
  };
};

/**
 * Cinema-grade product gallery — image-led, multi-shot hero.
 *
 * Diffuser variant (image-heavy mini-grid):
 *   • Big hero image (lg col-8 row-4) with thumbnail click-to-swap
 *   • 2×2 thumbnail well (lg col-4 row-4) — four supporting shots
 *   • Two macro detail strips below the hero (lg col-8) — atmosphere
 *   • Sticky on lg+
 *
 * Oil variant:
 *   • ScentMoodTile primary
 *   • One or two BrandSeal companion frames
 *   • A scent-notes infographic panel
 */
export default function Gallery({
  images,
  credentialBadge,
  productHandle,
  productTitle,
  isOil,
  scentNotes,
}: Props) {
  const usingPlaceholders =
    isOil &&
    (images.length === 0 ||
      images.every(
        (img) =>
          img.url.endsWith(".svg") || img.url.includes("/placeholders/"),
      ));

  if (usingPlaceholders) {
    return (
      <OilGallery
        handle={productHandle}
        title={productTitle}
        scentNotes={scentNotes}
      />
    );
  }

  return (
    <DiffuserGallery
      images={images}
      credentialBadge={credentialBadge}
    />
  );
}

/* ------------------------------------------------------------------ */
/* Diffuser variant — image-heavy hero                                 */
/* ------------------------------------------------------------------ */

function DiffuserGallery({
  images,
  credentialBadge,
}: {
  images: ProductImage[];
  credentialBadge?: string;
}) {
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);
  const hero = images[active] ?? images[0];

  // Four thumbnails for the 2×2 well — skip the active and prefer early shots.
  const thumbs = useMemo(() => {
    const seen = new Set<number>([active]);
    const out: Array<{ img: ProductImage; i: number }> = [];
    for (let i = 0; i < images.length && out.length < 4; i++) {
      if (seen.has(i)) continue;
      seen.add(i);
      out.push({ img: images[i], i });
    }
    return out;
  }, [images, active]);

  // Two atmospheric detail strips below the hero — pulled from later in the
  // image array (the macro / detail takes), falling back to thumbs if absent.
  const detailStrips = useMemo(() => {
    const used = new Set<number>([active, ...thumbs.map((t) => t.i)]);
    const out: ProductImage[] = [];
    // Walk backwards from end to favour detail shots.
    for (let i = images.length - 1; i >= 0 && out.length < 2; i--) {
      if (used.has(i)) continue;
      used.add(i);
      out.push(images[i]);
    }
    return out;
  }, [images, active, thumbs]);

  return (
    <div className="lg:sticky lg:top-24 space-y-4 md:space-y-5">
      {/* Mini 12-col grid: hero (8 wide × 4 tall) + 2×2 thumbnail well (4 wide × 4 tall) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 lg:auto-rows-[140px] gap-4 md:gap-5">
        {/* Hero — col-span-8, row-span-4 */}
        <Reveal direction="scale" className="lg:col-span-8 lg:row-span-4">
          <motion.div
            key={hero?.url}
            initial={reduced ? false : { opacity: 0.55, scale: 1.012 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full h-[78vw] lg:h-full aspect-[4/5] lg:aspect-auto overflow-hidden bg-paper border border-line-soft"
          >
            {credentialBadge && (
              <span className="absolute top-5 left-5 z-10 eyebrow-pill bg-ivory text-charcoal border-line">
                {credentialBadge}
              </span>
            )}
            {hero && (
              <Image
                src={hero.url}
                alt={hero.alt}
                fill
                priority
                sizes="(min-width: 1024px) 42vw, 100vw"
                className="object-cover"
              />
            )}
          </motion.div>
        </Reveal>

        {/* 2×2 thumbnail well — four cells, each col-span-2 / row-span-2 */}
        {thumbs.map(({ img, i }) => (
          <button
            key={`thumb-${i}`}
            type="button"
            onClick={() => setActive(i)}
            className={cn(
              "group relative lg:col-span-2 lg:row-span-2 overflow-hidden bg-paper border transition-all duration-300",
              "border-line-soft hover:border-line",
              // On mobile they stack — use square aspect; on lg+ the grid sizes them.
              "aspect-square lg:aspect-auto",
            )}
            aria-label={`View shot ${i + 1}`}
          >
            <Image
              src={img.url}
              alt={img.alt}
              fill
              sizes="(min-width: 1024px) 14vw, 45vw"
              className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
            />
          </button>
        ))}

        {/* Detail strips — beneath the hero, col-span-8 / row-span-2, two cells horizontally */}
        {detailStrips.length > 0 && (
          <div className="lg:col-span-8 lg:row-span-2 grid grid-cols-2 gap-4 md:gap-5">
            {detailStrips.map((img, i) => (
              <figure
                key={`strip-${i}`}
                className="relative aspect-[4/3] lg:aspect-auto lg:h-full overflow-hidden bg-paper border border-line-soft"
              >
                <Image
                  src={img.url}
                  alt={img.alt}
                  fill
                  sizes="(min-width: 1024px) 21vw, 50vw"
                  className="object-cover"
                />
              </figure>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Oil variant                                                         */
/* ------------------------------------------------------------------ */

function OilGallery({
  handle,
  title,
  scentNotes,
}: {
  handle: string;
  title: string;
  scentNotes?: { top: string[]; heart: string[]; base: string[] };
}) {
  return (
    <div className="lg:sticky lg:top-24 space-y-6 md:space-y-8">
      <Reveal direction="scale">
        <div className="border border-line-soft">
          <ScentMoodTile handle={handle} title={title} />
        </div>
      </Reveal>

      <div className="grid grid-cols-2 gap-3 md:gap-4">
        <BrandSeal
          src={3}
          alt="Sealed by hand — wax detail"
          caption="Sealed by hand"
        />

        <figure className="block">
          <div className="relative aspect-[4/5] w-full overflow-hidden border border-line bg-paper">
            <NotesInfographic notes={scentNotes} />
          </div>
          <figcaption className="mt-4 text-[10px] tracking-[0.32em] uppercase text-charcoal-soft">
            The composition
          </figcaption>
        </figure>
      </div>

      <BrandSeal
        src={4}
        alt="Fabric tag — credential"
        aspect="landscape"
        caption="Fabric tag · credential"
      />
    </div>
  );
}

function NotesInfographic({
  notes,
}: {
  notes?: { top: string[]; heart: string[]; base: string[] };
}) {
  if (!notes) {
    return (
      <div className="absolute inset-0 flex items-center justify-center font-display text-charcoal-soft/60 text-[14px]">
        The composition
      </div>
    );
  }
  const rows: Array<{ label: string; values: string[] }> = [
    { label: "Top", values: notes.top },
    { label: "Heart", values: notes.heart },
    { label: "Base", values: notes.base },
  ];
  return (
    <div className="absolute inset-0 flex flex-col justify-center gap-5 p-6 md:p-8">
      {rows.map((row, idx) => (
        <div key={row.label} className="flex flex-col gap-1.5">
          <div className="flex items-center gap-3">
            <span className="text-clay text-[10px] tracking-[0.32em] uppercase">
              0{idx + 1}
            </span>
            <span className="eyebrow">{row.label}</span>
            <span
              aria-hidden
              className="flex-1 h-px bg-line-soft"
            />
          </div>
          <p className="font-display text-[13px] md:text-[14px] leading-[1.35] text-charcoal">
            {row.values.join(" · ")}
          </p>
        </div>
      ))}
    </div>
  );
}
