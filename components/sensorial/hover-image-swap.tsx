"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { cn } from "@/lib/utils";

type Img = {
  src: string;
  alt: string;
  imageFocus?: string;
  fit?: "cover" | "contain";
};

type Aspect = "tall" | "square" | "video" | "wide";

type Props = {
  primary: Img;
  secondary: Img;
  aspect?: Aspect;
  caption?: string;
  href?: string;
  className?: string;
};

const ASPECT: Record<Aspect, string> = {
  tall: "aspect-[3/4]",
  square: "aspect-square",
  video: "aspect-video",
  wide: "aspect-[21/9]",
};

/**
 * Image that swaps to a secondary on hover with a 300ms opacity fade.
 * Wraps in a Link when `href` is set.
 */
export default function HoverImageSwap({
  primary,
  secondary,
  aspect = "tall",
  caption,
  href,
  className,
}: Props) {
  const [hover, setHover] = useState(false);

  const card = (
    <figure className={cn("group", className)}>
      <div
        className={cn(
          "relative w-full overflow-hidden bg-white",
          ASPECT[aspect],
        )}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
      >
        <Image
          src={primary.src}
          alt={primary.alt}
          fill
          sizes="(min-width: 1024px) 40vw, 100vw"
          className={cn(
            "absolute inset-0 transition-opacity duration-500 ease-out",
            primary.fit === "contain" ? "object-contain p-6" : "object-cover",
            hover ? "opacity-0" : "opacity-100",
          )}
          style={primary.imageFocus ? { objectPosition: primary.imageFocus } : undefined}
        />
        <Image
          src={secondary.src}
          alt={secondary.alt}
          fill
          sizes="(min-width: 1024px) 40vw, 100vw"
          className={cn(
            "absolute inset-0 transition-opacity duration-500 ease-out",
            secondary.fit === "contain" ? "object-contain p-6" : "object-cover",
            hover ? "opacity-100" : "opacity-0",
          )}
          style={secondary.imageFocus ? { objectPosition: secondary.imageFocus } : undefined}
        />
      </div>
      {caption ? (
        <figcaption className="mt-3 inline-flex items-center gap-2 text-[10px] tracking-[0.32em] uppercase text-charcoal-soft">
          <span aria-hidden className="h-px w-5 bg-clay/70" />
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );

  return href ? <Link href={href} className="block">{card}</Link> : card;
}
