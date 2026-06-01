import { cn } from "@/lib/utils";

type Props = {
  /** Top tracked label (e.g. "Plate 01" or "The drawing room") */
  label: string;
  /** Body sentence — short. Supports *italic clay emphasis*. */
  body?: string;
  /** Right-side meta (e.g. "Mumbai · 2026"). */
  meta?: string;
  align?: "left" | "center" | "right";
  className?: string;
};

function renderEmphasis(input: string) {
  return input.split(/(\*[^*]+\*)/g).map((token, i) => {
    if (token.startsWith("*") && token.endsWith("*") && token.length >= 2) {
      return (
        <span key={i} className="italic text-earth">
          {token.slice(1, -1)}
        </span>
      );
    }
    return <span key={i}>{token}</span>;
  });
}

/**
 * Tiny editorial caption used under images and figures. Structured as
 * label · optional body · optional meta on a hairline-anchored row.
 */
export default function EditorialCaption({
  label,
  body,
  meta,
  align = "left",
  className,
}: Props) {
  const alignClass =
    align === "center" ? "text-center" : align === "right" ? "text-right" : "text-left";
  return (
    <figcaption className={cn("border-t border-line-soft pt-3", alignClass, className)}>
      <div
        className={cn(
          "flex flex-wrap items-baseline gap-x-4 gap-y-1",
          align === "center"
            ? "justify-center"
            : align === "right"
              ? "justify-end"
              : "justify-between",
        )}
      >
        <span className="text-[10px] tracking-[0.32em] uppercase text-charcoal-soft">
          {label}
        </span>
        {meta ? (
          <span className="text-[10px] tracking-[0.32em] uppercase text-charcoal-soft/70">
            {meta}
          </span>
        ) : null}
      </div>
      {body ? (
        <p className="mt-2 font-display font-light text-[14px] md:text-[15px] leading-[1.5] text-charcoal-soft max-w-[58ch]">
          {renderEmphasis(body)}
        </p>
      ) : null}
    </figcaption>
  );
}
