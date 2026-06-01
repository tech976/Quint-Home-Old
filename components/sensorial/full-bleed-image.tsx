import Image from "next/image";
import { cn } from "@/lib/utils";

type Aspect = "video" | "wide" | "tall" | "square";
type OverlayAlign = "left" | "right" | "center" | "bottom-left" | "bottom-right";
type Dim = "none" | "soft" | "strong";

type Props = {
  src: string;
  alt: string;
  aspect?: Aspect;
  eyebrow?: string;
  /** Headline; supports `*italic clay emphasis*` runs. */
  headline?: string;
  caption?: string;
  overlayAlign?: OverlayAlign;
  dim?: Dim;
  imageFocus?: string;
  className?: string;
  /** Prevent the full-bleed behaviour (stay inside parent width). */
  contained?: boolean;
};

const ASPECT: Record<Aspect, string> = {
  video: "aspect-video",
  wide: "aspect-[21/9]",
  tall: "aspect-[3/4]",
  square: "aspect-square",
};

const DIM_GRADIENT: Record<Dim, string> = {
  none: "none",
  soft: "linear-gradient(to bottom, rgba(41,51,41,0.18) 0%, rgba(41,51,41,0) 35%, rgba(41,51,41,0) 65%, rgba(41,51,41,0.35) 100%)",
  strong: "linear-gradient(to bottom, rgba(41,51,41,0.55) 0%, rgba(41,51,41,0.15) 40%, rgba(41,51,41,0.15) 60%, rgba(41,51,41,0.65) 100%)",
};

function renderEmphasis(input: string) {
  return input.split(/(\*[^*]+\*)/g).map((token, i) => {
    if (token.startsWith("*") && token.endsWith("*") && token.length >= 2) {
      return (
        <span key={i} className="italic font-light text-clay/90">
          {token.slice(1, -1)}
        </span>
      );
    }
    return <span key={i}>{token}</span>;
  });
}

/**
 * Full-bleed image moment. Breaks out of any container to span the viewport.
 * Optional overlay text — set `dim` to ensure the text reads cleanly.
 */
export default function FullBleedImage({
  src,
  alt,
  aspect = "wide",
  eyebrow,
  headline,
  caption,
  overlayAlign = "bottom-left",
  dim = "none",
  imageFocus,
  className,
  contained = false,
}: Props) {
  const align = overlayAlign;
  const positionClass = (() => {
    switch (align) {
      case "left":
        return "items-center justify-start text-left";
      case "right":
        return "items-center justify-end text-right";
      case "center":
        return "items-center justify-center text-center";
      case "bottom-right":
        return "items-end justify-end text-right";
      case "bottom-left":
      default:
        return "items-end justify-start text-left";
    }
  })();

  return (
    <figure
      className={cn(
        contained ? "w-full" : "image-bleed-full",
        "relative overflow-hidden bg-charcoal",
        ASPECT[aspect],
        className,
      )}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes="100vw"
        className="object-cover"
        style={imageFocus ? { objectPosition: imageFocus } : undefined}
        priority
      />
      {dim !== "none" ? (
        <span
          aria-hidden
          className="absolute inset-0 pointer-events-none"
          style={{ background: DIM_GRADIENT[dim] }}
        />
      ) : null}
      {(eyebrow || headline || caption) ? (
        <div
          className={cn(
            "absolute inset-0 flex p-6 md:p-12 lg:p-16 text-ivory",
            positionClass,
          )}
        >
          <div className="max-w-2xl">
            {eyebrow ? (
              <p className="text-[10px] tracking-[0.32em] uppercase text-ivory/75">
                {eyebrow}
              </p>
            ) : null}
            {headline ? (
              <h2 className="display-xl mt-5 !text-ivory">
                {renderEmphasis(headline)}
              </h2>
            ) : null}
            {caption ? (
              <p className="mt-6 text-[11px] tracking-[0.32em] uppercase text-ivory/70">
                {caption}
              </p>
            ) : null}
          </div>
        </div>
      ) : null}
    </figure>
  );
}
