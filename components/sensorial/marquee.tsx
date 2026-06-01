"use client";

import { cn } from "@/lib/utils";

type MarqueeProps = {
  items: string[];
  /** Seconds per loop. Default 60 — slow editorial pace. */
  duration?: number;
  className?: string;
  /** `display` uses Noto Serif large; `eyebrow` uses Inter small uppercase. */
  variant?: "display" | "eyebrow";
  /** Separator character rendered between items. Default "·". */
  separator?: string;
};

/**
 * Slow horizontal infinite marquee. CSS-only animation; respects
 * `prefers-reduced-motion` (falls back to a static row).
 *
 * The items list is rendered twice in a single track that animates from
 * 0 → -50%, which gives a seamless loop because the second half is an
 * exact copy of the first.
 */
export default function Marquee({
  items,
  duration = 60,
  className,
  variant = "display",
  separator = "·",
}: MarqueeProps) {
  if (items.length === 0) return null;

  // Display: light italic serif at a restrained size — quiet, editorial.
  // Eyebrow: tracked uppercase Inter at body weight; soft charcoal.
  const typography =
    variant === "display"
      ? "font-display font-light italic text-[clamp(22px,2.6vw,40px)] text-charcoal/55"
      : "text-[10px] tracking-[0.32em] uppercase text-charcoal-soft/85 font-normal";

  const renderRow = (keyPrefix: string) =>
    items.map((item, idx) => (
      <span
        key={`${keyPrefix}-${idx}`}
        className="inline-flex items-center shrink-0"
      >
        <span className="px-10 whitespace-nowrap">{item}</span>
        <span aria-hidden="true" className="text-clay/45 select-none not-italic">
          {separator}
        </span>
      </span>
    ));

  return (
    <div
      className={cn(
        "relative w-full overflow-hidden no-scrollbar",
        typography,
        className,
      )}
      aria-label={items.join(", ")}
    >
      <div
        className="quint-marquee-track flex w-max items-center"
        style={{
          animation: `quint-marquee ${duration}s linear infinite`,
          willChange: "transform",
        }}
      >
        {renderRow("a")}
        {/* Duplicate identical content for seamless looping. */}
        <span aria-hidden="true" className="contents">
          {renderRow("b")}
        </span>
      </div>
    </div>
  );
}
