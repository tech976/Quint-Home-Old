import Image from "next/image";
import { cn } from "@/lib/utils";

type Span = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;

export type MosaicCell = {
  src: string;
  alt: string;
  /** Column span on lg+. 1–12 of a 12-col grid. Default 4. */
  cols?: Span;
  /** Row span on lg+. 1–8 of auto rows. Default 4. */
  rows?: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;
  caption?: string;
  captionPlacement?: "overlay" | "below" | "none";
  fit?: "cover" | "contain";
  imageFocus?: string;
};

type Props = {
  cells: MosaicCell[];
  gap?: 1 | 2 | 3 | 4 | 5 | 6;
  className?: string;
};

const COL_SPAN: Record<Span, string> = {
  1: "lg:col-span-1",
  2: "lg:col-span-2",
  3: "lg:col-span-3",
  4: "lg:col-span-4",
  5: "lg:col-span-5",
  6: "lg:col-span-6",
  7: "lg:col-span-7",
  8: "lg:col-span-8",
  9: "lg:col-span-9",
  10: "lg:col-span-10",
  11: "lg:col-span-11",
  12: "lg:col-span-12",
};

const ROW_SPAN: Record<NonNullable<MosaicCell["rows"]>, string> = {
  1: "lg:row-span-1",
  2: "lg:row-span-2",
  3: "lg:row-span-3",
  4: "lg:row-span-4",
  5: "lg:row-span-5",
  6: "lg:row-span-6",
  7: "lg:row-span-7",
  8: "lg:row-span-8",
};

const GAP_CLASS: Record<NonNullable<Props["gap"]>, string> = {
  1: "gap-1",
  2: "gap-2",
  3: "gap-3",
  4: "gap-4",
  5: "gap-5",
  6: "gap-6",
};

/**
 * Asymmetric editorial mosaic on a 12-col × auto-row grid. Each cell declares
 * its own col/row span. On mobile cells stack full-width in source order.
 */
export default function ImageMosaic({ cells, gap = 3, className }: Props) {
  return (
    <div
      className={cn(
        "grid grid-cols-1 lg:grid-cols-12 lg:auto-rows-[80px]",
        GAP_CLASS[gap],
        className,
      )}
    >
      {cells.map((cell, i) => {
        const placement = cell.captionPlacement ?? (cell.caption ? "below" : "none");
        return (
          <figure
            key={`${cell.src}-${i}`}
            className={cn(
              "relative",
              COL_SPAN[cell.cols ?? 4],
              ROW_SPAN[cell.rows ?? 4],
            )}
          >
            <div className="relative w-full h-[60vw] lg:h-full overflow-hidden bg-white">
              <Image
                src={cell.src}
                alt={cell.alt}
                fill
                sizes="(min-width: 1024px) 60vw, 100vw"
                className={cn(
                  cell.fit === "contain" ? "object-contain p-6" : "object-cover",
                )}
                style={cell.imageFocus ? { objectPosition: cell.imageFocus } : undefined}
              />
              {placement === "overlay" && cell.caption ? (
                <>
                  <span
                    aria-hidden
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background:
                        "linear-gradient(to top, rgba(41,51,41,0.55) 0%, rgba(41,51,41,0) 45%)",
                    }}
                  />
                  <figcaption className="absolute bottom-4 left-4 text-[10px] tracking-[0.32em] uppercase text-ivory/90">
                    {cell.caption}
                  </figcaption>
                </>
              ) : null}
            </div>
            {placement === "below" && cell.caption ? (
              <figcaption className="mt-3 inline-flex items-center gap-2 text-[10px] tracking-[0.32em] uppercase text-charcoal-soft">
                <span aria-hidden className="h-px w-5 bg-clay/70" />
                {cell.caption}
              </figcaption>
            ) : null}
          </figure>
        );
      })}
    </div>
  );
}
