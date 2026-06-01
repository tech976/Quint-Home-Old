"use client";

import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

type Cell = {
  src: string;
  alt: string;
  caption?: string;
  href?: string;
  imageFocus?: string;
};

type Aspect = "tall" | "square" | "video";

type Props = {
  cells: Cell[];
  aspect?: Aspect;
  /** Cell width on lg+ in px. Default 360. */
  cellWidthLg?: number;
  className?: string;
};

const ASPECT: Record<Aspect, string> = {
  tall: "aspect-[3/4]",
  square: "aspect-square",
  video: "aspect-video",
};

/**
 * Horizontal image strip with scroll-snap. Works on mobile + desktop.
 * Cells can be linked. Captions sit below in eyebrow style.
 */
export default function ImageStripScroll({
  cells,
  aspect = "tall",
  cellWidthLg = 360,
  className,
}: Props) {
  return (
    <div
      className={cn(
        "no-scrollbar flex gap-3 md:gap-4 overflow-x-auto snap-x snap-mandatory scroll-pl-6 md:scroll-pl-10 lg:scroll-pl-16 px-6 md:px-10 lg:px-16 -mx-6 md:-mx-10 lg:-mx-16",
        className,
      )}
    >
      {cells.map((cell, i) => {
        const inner = (
          <figure className="snap-start shrink-0" style={{ width: cellWidthLg }}>
            <div
              className={cn(
                "relative w-full overflow-hidden bg-white",
                ASPECT[aspect],
              )}
            >
              <Image
                src={cell.src}
                alt={cell.alt}
                fill
                sizes={`${cellWidthLg}px`}
                className="object-cover"
                style={cell.imageFocus ? { objectPosition: cell.imageFocus } : undefined}
              />
            </div>
            {cell.caption ? (
              <figcaption className="mt-3 inline-flex items-center gap-2 text-[10px] tracking-[0.32em] uppercase text-charcoal-soft">
                <span aria-hidden className="h-px w-5 bg-clay/70" />
                {cell.caption}
              </figcaption>
            ) : null}
          </figure>
        );
        return cell.href ? (
          <Link key={i} href={cell.href} className="block hover:opacity-90 transition-opacity">
            {inner}
          </Link>
        ) : (
          <div key={i}>{inner}</div>
        );
      })}
    </div>
  );
}
