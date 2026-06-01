import { cn } from "@/lib/utils";

type SectionLabelProps = {
  /** Two-digit ordinal, e.g. "01", "02". Rendered in Solar Clay. */
  number: string;
  /** Label text, e.g. "The Range". Rendered in muted charcoal. */
  label: string;
  align?: "left" | "center";
  className?: string;
};

/**
 * Numbered eyebrow used to anchor home/page sections.
 * Example: 01  /  The Range
 */
export default function SectionLabel({
  number,
  label,
  align = "left",
  className,
}: SectionLabelProps) {
  return (
    <p
      className={cn(
        "text-[10px] tracking-[0.32em] uppercase text-charcoal-soft",
        align === "center" && "text-center",
        className,
      )}
    >
      <span className="text-clay">{number}</span>
      <span className="text-clay/40 mx-2">/</span>
      {label}
    </p>
  );
}
