import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type GridDividerProps = {
  bg?: "void" | "mist" | "stardust" | "clay";
  /** Vertical thickness. `thin` 80px / `medium` 160px / `tall` 280px (md+). */
  height?: "thin" | "medium" | "tall";
  className?: string;
  children?: ReactNode;
};

/**
 * Subtle grid-line band separating sections — echoes the V2 guidelines
 * section pages. Renders a coloured surface overlaid with a faint vertical
 * 8-col grid. Children are centred.
 */
export default function GridDivider({
  bg = "stardust",
  height = "medium",
  className,
  children,
}: GridDividerProps) {
  const bgClass: Record<NonNullable<GridDividerProps["bg"]>, string> = {
    void: "bg-void text-ivory",
    mist: "bg-mist text-ivory",
    stardust: "bg-stardust text-charcoal",
    clay: "bg-clay text-ivory",
  };

  const heightClass: Record<NonNullable<GridDividerProps["height"]>, string> = {
    thin: "h-16 md:h-20",
    medium: "h-32 md:h-40",
    tall: "h-56 md:h-[280px]",
  };

  // Pick the grid colour that contrasts best with the surface.
  const gridVariant =
    bg === "stardust" ? "grid-overlay--dark" : "grid-overlay--light";

  return (
    <div
      className={cn(
        "grid-overlay relative w-full flex items-center justify-center",
        bgClass[bg],
        heightClass[height],
        gridVariant,
        className,
      )}
    >
      {children ? (
        <div className="relative z-[1] px-6 text-center">{children}</div>
      ) : null}
    </div>
  );
}
