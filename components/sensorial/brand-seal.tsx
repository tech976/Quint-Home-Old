import Image from "next/image";
import { cn } from "@/lib/utils";

type Aspect = "portrait" | "square" | "landscape";

type BrandSealProps = {
  /**
   * Index into the brand mockups library:
   * 1..4 → identity mockups (wax seal, embossed paper, wax seal #2, fabric tag) — `.jpeg`
   * 5..10 → lifestyle mockups (product-in-context shots from 05_Preview Mockups) — `.jpeg`/`.jpg`
   */
  src: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;
  alt: string;
  /** Optional caption rendered below in eyebrow style. */
  caption?: string;
  /**
   * Frame aspect ratio. Default `"portrait"` (4/5) suits the identity mockups
   * and most of the lifestyle shots. Use `"landscape"` for the wide hospitality
   * shot (mockup 10) and `"square"` where needed.
   */
  aspect?: Aspect;
  className?: string;
};

// Mockup 01–05 were copied with `.jpeg`; 06–10 with `.jpg`. Keep both.
const EXT: Record<BrandSealProps["src"], "jpeg" | "jpg"> = {
  1: "jpeg",
  2: "jpeg",
  3: "jpeg",
  4: "jpeg",
  5: "jpeg",
  6: "jpg",
  7: "jpg",
  8: "jpg",
  9: "jpg",
  10: "jpg",
};

const ASPECT: Record<Aspect, string> = {
  portrait: "aspect-[4/5]",
  square: "aspect-square",
  landscape: "aspect-[16/10]",
};

/**
 * Frames a brand mockup image in a hairline-bordered frame. Drop-in for
 * journal/about/origin/range sections. Switch `aspect` to suit the source —
 * the identity and lifestyle mockups vary.
 */
export default function BrandSeal({
  src,
  alt,
  caption,
  aspect = "portrait",
  className,
}: BrandSealProps) {
  const pad = src.toString().padStart(2, "0");
  const path = `/brand/mockups/${pad}.${EXT[src]}`;
  return (
    <figure className={cn("block", className)}>
      <div
        className={cn(
          "relative w-full overflow-hidden border border-line",
          ASPECT[aspect],
        )}
      >
        <Image
          src={path}
          alt={alt}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
      {caption ? (
        <figcaption className="mt-4 text-[10px] tracking-[0.32em] uppercase text-charcoal-soft">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
