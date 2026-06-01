import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type BigSerifTitleProps = {
  /**
   * Whole title as a string. Wrap italic-emphasis runs in single asterisks:
   *   "Two devices. *One range.*"
   * The asterisked run is rendered as italic clay-coloured emphasis.
   * Multiple emphasis runs are supported.
   */
  children: string;
  as?: "h1" | "h2" | "h3";
  size?: "mega" | "xl" | "lg";
  className?: string;
};

const sizeClass: Record<NonNullable<BigSerifTitleProps["size"]>, string> = {
  mega: "display-mega",
  xl: "display-xl",
  lg: "display-lg",
};

/**
 * Parse a title string of the form
 *   "Plain text *italic emphasis* more plain text *another* tail"
 * into a flat array of React nodes — plain runs as strings, asterisked
 * runs wrapped in an italic clay <span>.
 */
function parseEmphasis(input: string): ReactNode[] {
  const parts: ReactNode[] = [];
  // Split on *…* runs; capture group keeps the delimiters.
  const tokens = input.split(/(\*[^*]+\*)/g);
  tokens.forEach((token, idx) => {
    if (!token) return;
    if (token.startsWith("*") && token.endsWith("*") && token.length >= 2) {
      parts.push(
        // Italic emphasis uses Rammed Earth (deeper terracotta) rather than
        // full Solar Clay so the accent reads as considered, not shouted.
        <span key={idx} className="italic font-light text-earth">
          {token.slice(1, -1)}
        </span>,
      );
    } else {
      parts.push(token);
    }
  });
  return parts;
}

/**
 * Editorial display title in Noto Serif with optional italic emphasis runs.
 *
 * Usage:
 *   <BigSerifTitle as="h2" size="xl">
 *     Two devices. *One range.*
 *   </BigSerifTitle>
 */
export default function BigSerifTitle({
  children,
  as = "h2",
  size = "lg",
  className,
}: BigSerifTitleProps) {
  const nodes = parseEmphasis(children);
  const Tag = as;
  return (
    <Tag className={cn(sizeClass[size], "text-charcoal", className)}>
      {nodes}
    </Tag>
  );
}
