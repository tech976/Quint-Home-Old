import Image from "next/image";
import { cn } from "@/lib/utils";

type Cell = {
  src: string;
  alt: string;
  caption?: string;
  imageFocus?: string;
  /** Override default fit. */
  fit?: "cover" | "contain";
};

type Props = {
  cells: Cell[];
  /** Optional small eyebrow above the spread. */
  eyebrow?: string;
  /** Optional headline above the spread. Supports `*italic clay emphasis*`. */
  headline?: string;
  className?: string;
};

function renderEmphasis(input: string) {
  return input.split(/(\*[^*]+\*)/g).map((token, i) => {
    if (token.startsWith("*") && token.endsWith("*") && token.length >= 2) {
      return (
        <span key={i} className="italic font-light text-earth">
          {token.slice(1, -1)}
        </span>
      );
    }
    return <span key={i}>{token}</span>;
  });
}

/**
 * Magazine-style multi-image spread. Picks an opinionated 12-col asymmetric
 * grid pattern based on the number of cells (6–9). Mobile stacks all cells
 * full-width.
 *
 * Patterns (each entry = [colSpan, rowSpan]):
 *   6 cells → tall|tall | sq | sq|tall | wide
 *   7 cells → tall | wide | sq|sq|sq | tall|sq
 *   8 cells → sq|sq | wide|tall | sq|sq | tall|sq
 *   9 cells → sq×9 (uniform 3×3)
 */
const PATTERNS: Record<number, Array<[number, number]>> = {
  6: [
    [4, 6], [4, 6], [4, 6],
    [5, 4], [3, 4], [4, 4],
  ],
  7: [
    [5, 6], [4, 6], [3, 6],
    [3, 5], [3, 5], [3, 5], [3, 5],
  ],
  8: [
    [6, 5], [3, 5], [3, 5],
    [4, 4], [4, 4], [4, 4],
    [6, 4], [6, 4],
  ],
  9: [
    [4, 4], [4, 4], [4, 4],
    [4, 4], [4, 4], [4, 4],
    [4, 4], [4, 4], [4, 4],
  ],
};

const COL_CLASS: Record<number, string> = {
  3: "lg:col-span-3",
  4: "lg:col-span-4",
  5: "lg:col-span-5",
  6: "lg:col-span-6",
};

const ROW_CLASS: Record<number, string> = {
  4: "lg:row-span-4",
  5: "lg:row-span-5",
  6: "lg:row-span-6",
};

export default function MosaicSpread({
  cells,
  eyebrow,
  headline,
  className,
}: Props) {
  const pattern = PATTERNS[cells.length] ?? PATTERNS[6];
  return (
    <div className={className}>
      {(eyebrow || headline) ? (
        <header className="mb-10 md:mb-14 max-w-2xl">
          {eyebrow ? (
            <p className="text-[10px] tracking-[0.32em] uppercase text-charcoal-soft">
              <span className="text-clay">·</span>
              <span className="mx-2 text-clay/40">/</span>
              {eyebrow}
            </p>
          ) : null}
          {headline ? (
            <h2 className="display-xl mt-6">{renderEmphasis(headline)}</h2>
          ) : null}
        </header>
      ) : null}
      <div className="grid grid-cols-1 lg:grid-cols-12 lg:auto-rows-[64px] gap-3">
        {cells.slice(0, pattern.length).map((cell, i) => {
          const [cols, rows] = pattern[i] ?? [4, 4];
          return (
            <figure
              key={`${cell.src}-${i}`}
              className={cn("relative", COL_CLASS[cols], ROW_CLASS[rows])}
            >
              <div className="relative w-full h-[60vw] lg:h-full overflow-hidden bg-white">
                <Image
                  src={cell.src}
                  alt={cell.alt}
                  fill
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className={
                    cell.fit === "contain" ? "object-contain p-6" : "object-cover"
                  }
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
        })}
      </div>
    </div>
  );
}
