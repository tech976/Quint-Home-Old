import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type AirElevatedTagProps = {
  /** `dark` → charcoal text; `light` → ivory text (for dark photography). */
  variant?: "dark" | "light";
  className?: string;
  children?: ReactNode;
};

/**
 * Boxed tagline plate (V2 guidelines hero-corner placement).
 * Consumer is responsible for positioning (typically `absolute` corner).
 * Defaults to "AIR ELEVATED".
 */
export default function AirElevatedTag({
  variant = "dark",
  className,
  children,
}: AirElevatedTagProps) {
  const colorClass = variant === "light" ? "text-ivory" : "text-charcoal";
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 border border-current px-3 py-2",
        "text-[10px] tracking-[0.32em] uppercase leading-none",
        colorClass,
        className,
      )}
    >
      {children ?? "Air Elevated"}
    </span>
  );
}
