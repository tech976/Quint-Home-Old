"use client";

import Image from "next/image";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import { useRef } from "react";

type Props = {
  src: string;
  alt: string;
  priority?: boolean;
  className?: string;
  sizes?: string;
  /** Vertical translate range in pixels — positive means image moves up as user scrolls down */
  range?: number;
  /** Scale at the start of the scroll (top of viewport) */
  startScale?: number;
};

/**
 * Scroll-driven parallax wrapper around next/image. The image translates
 * vertically while the surrounding section scrolls — gives a subtle cinematic
 * depth without parallax scroll-jank. Anchored to the parent's scroll position.
 */
export default function ParallaxImage({
  src,
  alt,
  priority,
  className,
  sizes,
  range = 60,
  startScale = 1.06,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [-range, range]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [startScale, 1, startScale]);

  return (
    <div ref={ref} className={`relative overflow-hidden ${className ?? ""}`}>
      <motion.div
        style={reduced ? undefined : { y, scale }}
        className="absolute inset-0"
      >
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes ?? "100vw"}
          className="object-cover"
        />
      </motion.div>
    </div>
  );
}
