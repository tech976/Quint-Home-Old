import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type PullQuoteProps = {
  children: ReactNode;
  /** Attribution rendered below in eyebrow style. */
  attribution?: string;
  align?: "left" | "center";
  className?: string;
};

/**
 * Editorial pull quote in oversized italic serif, with optional attribution.
 * Centred by default.
 */
export default function PullQuote({
  children,
  attribution,
  align = "center",
  className,
}: PullQuoteProps) {
  const isCenter = align === "center";
  return (
    <blockquote
      className={cn(
        "max-w-4xl",
        isCenter ? "mx-auto text-center" : "text-left",
        className,
      )}
    >
      <p className="display-xl italic font-light text-charcoal">{children}</p>
      {attribution ? (
        <footer
          className={cn(
            "mt-8 text-[10px] tracking-[0.32em] uppercase text-charcoal-soft",
            !isCenter && "text-left",
          )}
        >
          <span aria-hidden="true" className="text-clay mr-2">
            &mdash;
          </span>
          {attribution}
        </footer>
      ) : null}
    </blockquote>
  );
}
