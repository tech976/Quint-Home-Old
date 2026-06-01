"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

type Props = {
  /** Path to mp4 (required) */
  mp4: string;
  /** Optional webm fallback (loaded first by browsers that support it) */
  webm?: string;
  /** Static image shown until video is ready to play */
  poster: string;
  /** Alt text for the poster image */
  alt: string;
  className?: string;
  /** Crop / object-position. Defaults to cover-center */
  objectPosition?: string;
};

/**
 * VideoShowcase — silent looping product video.
 *  • Lazy-loads via IntersectionObserver (no buffering off-screen).
 *  • Honours prefers-reduced-motion (stays on the poster).
 *  • Pauses when out of view to save battery.
 *  • Renders a high-quality next/image poster for instant LCP.
 */
export default function VideoShowcase({
  mp4,
  webm,
  poster,
  alt,
  className,
  objectPosition,
}: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [ready, setReady] = useState(false);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    if (!containerRef.current) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setShouldLoad(true);
            videoRef.current?.play().catch(() => undefined);
          } else {
            videoRef.current?.pause();
          }
        }
      },
      { threshold: 0.25 },
    );
    io.observe(containerRef.current);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={containerRef} className={`relative overflow-hidden ${className ?? ""}`}>
      {/* Poster image — always rendered for LCP and as fallback */}
      <Image
        src={poster}
        alt={alt}
        fill
        sizes="(min-width: 1024px) 60vw, 100vw"
        className={`object-cover transition-opacity duration-700 ${ready ? "opacity-0" : "opacity-100"}`}
        style={objectPosition ? { objectPosition } : undefined}
      />
      {shouldLoad && (
        <video
          ref={videoRef}
          aria-hidden
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          onCanPlay={() => setReady(true)}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${ready ? "opacity-100" : "opacity-0"}`}
          style={objectPosition ? { objectPosition } : undefined}
        >
          {webm && <source src={webm} type="video/webm" />}
          <source src={mp4} type="video/mp4" />
        </video>
      )}
    </div>
  );
}
