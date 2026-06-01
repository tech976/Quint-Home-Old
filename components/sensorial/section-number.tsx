import { cn } from "@/lib/utils";

type SectionNumberProps = {
  /** Numeral to render, e.g. "01", "02". */
  value: string;
  className?: string;
};

/**
 * Oversized Solar Clay numeral for asymmetric editorial layouts.
 * Pair with a serif title or eyebrow.
 */
export default function SectionNumber({
  value,
  className,
}: SectionNumberProps) {
  return (
    <span
      className={cn("font-display font-light text-clay opacity-90 block", className)}
      style={{
        fontSize: "clamp(48px, 7vw, 88px)",
        lineHeight: 0.85,
        letterSpacing: "-0.028em",
      }}
    >
      {value}
    </span>
  );
}
