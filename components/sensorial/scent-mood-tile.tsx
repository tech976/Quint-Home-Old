import { cn } from "@/lib/utils";

type ScentMoodTileProps = {
  /** Scent handle — used to look up the gradient pair. */
  handle: string;
  /** Title rendered centred in serif. */
  title: string;
  className?: string;
};

type GradientPair = {
  from: string;
  to: string;
  /** Whether the gradient is dark enough that we need light text. */
  dark: boolean;
};

const moodMap: Record<string, GradientPair> = {
  "first-light":        { from: "#FAF1DA", to: "#E8DCB8", dark: false },
  "temple-dusk":        { from: "#3A2E22", to: "#6E4926", dark: true  },
  "monsoon-earth":      { from: "#4A5749", to: "#324036", dark: true  },
  "petrichor":          { from: "#5C6A57", to: "#3D4A3B", dark: true  },
  "the-drawing-room":   { from: "#5D372A", to: "#3A2118", dark: true  },
  "the-nordic-suite":   { from: "#E8EBE4", to: "#B3BFB9", dark: false },
  "cote-dazur":         { from: "#E9D9B8", to: "#C7A871", dark: false },
  "grand-lobby-hilton": { from: "#D8C39C", to: "#A37C4C", dark: false },
  "the-carlton-room":   { from: "#4A2F25", to: "#7C3F1E", dark: true  },
};

const fallback: GradientPair = { from: "#EEE4D8", to: "#A6BAB6", dark: false };

/**
 * Soft mood gradient tile — fallback / hero for scents that don't have
 * (or don't yet have) a real photograph. Maps a scent handle to a
 * curated colour pair and renders the title centred in serif.
 */
export default function ScentMoodTile({
  handle,
  title,
  className,
}: ScentMoodTileProps) {
  const pair = moodMap[handle] ?? fallback;
  const textColor = pair.dark ? "text-ivory" : "text-charcoal";

  return (
    <div
      className={cn(
        "relative flex items-center justify-center overflow-hidden",
        "w-full aspect-[3/4]",
        className,
      )}
      style={{
        backgroundImage: `linear-gradient(to bottom, ${pair.from}, ${pair.to})`,
      }}
    >
      <span
        className={cn(
          "font-display text-[clamp(22px,3vw,32px)] text-center px-6",
          textColor,
        )}
        style={{ letterSpacing: "-0.014em", lineHeight: 1.1 }}
      >
        {title}
      </span>
    </div>
  );
}
