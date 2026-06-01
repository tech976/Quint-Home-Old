"use client";

import { useEffect, useRef, useState } from "react";

type Clip = {
  /** Optional WebM source for browsers that support it (smaller, sharper). */
  webm?: string;
  /** Required MP4 source — universal fallback. */
  mp4: string;
  /** Static frame shown until the video decodes. */
  poster: string;
};

/**
 * Three horizontal cold-air mist clips, cycled every 10 seconds.
 * Skipped `spill-proof.mp4` because it's portrait (1280×2276) and would
 * crop awkwardly in a cinema-width hero. The remaining clips are all 16:9.
 */
const CLIPS: Clip[] = [
  {
    webm: "/videos/atelier-hero.webm",
    mp4: "/videos/atelier-hero.mp4",
    poster: "/images/atelier-poster.jpg",
  },
  {
    webm: "/videos/atelier-operation.webm",
    mp4: "/videos/atelier-operation.mp4",
    poster: "/images/atelier-poster.jpg",
  },
  {
    mp4: "/videos/studio-lifestyle.mp4",
    poster: "/images/atelier-poster.jpg",
  },
];

const CLIP_DURATION_MS = 10_000;
const CROSSFADE_MS = 600;

/**
 * Hero — cinema playlist.
 *
 * Cycles through three horizontal clips, 10 seconds each, with a soft
 * 600ms opacity crossfade. Each clip loops in case its native length is
 * shorter than the slot. No text, no overlays — the video carries it.
 * Respects prefers-reduced-motion: holds the first clip without rotating.
 */
export default function Hero() {
  const [index, setIndex] = useState(0);
  const [reduced, setReduced] = useState(false);
  const videoRefs = useRef<Array<HTMLVideoElement | null>>([]);

  // Detect reduced motion (with live updates).
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(media.matches);
    const handle = (event: MediaQueryListEvent) => setReduced(event.matches);
    media.addEventListener("change", handle);
    return () => media.removeEventListener("change", handle);
  }, []);

  // Advance the playlist on a fixed 10s interval.
  useEffect(() => {
    if (reduced) return; // hold the first clip
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % CLIPS.length);
    }, CLIP_DURATION_MS);
    return () => window.clearInterval(id);
  }, [reduced]);

  // Play only the visible clip; pause the rest to keep bandwidth + CPU sane.
  useEffect(() => {
    videoRefs.current.forEach((video, i) => {
      if (!video) return;
      if (i === index) {
        // Reset to start so the loop is clean when we return to it later.
        try {
          video.currentTime = 0;
        } catch {
          // Some browsers throw on currentTime= before metadata is ready.
        }
        void video.play().catch(() => {
          /* autoplay can be blocked; ignore */
        });
      } else {
        video.pause();
      }
    });
  }, [index]);

  return (
    <section
      className="relative w-full overflow-hidden bg-void"
      style={{ height: "clamp(640px, 92vh, 1080px)" }}
      aria-label="Quint Home"
    >
      {CLIPS.map((clip, i) => (
        <video
          key={clip.mp4}
          ref={(el) => {
            videoRefs.current[i] = el;
          }}
          aria-hidden
          autoPlay={i === 0}
          muted
          loop
          playsInline
          preload={i === 0 ? "auto" : "metadata"}
          poster={clip.poster}
          className="absolute inset-0 h-full w-full object-cover transition-opacity ease-out"
          style={{
            opacity: i === index ? 1 : 0,
            transitionDuration: `${CROSSFADE_MS}ms`,
          }}
        >
          {clip.webm ? <source src={clip.webm} type="video/webm" /> : null}
          <source src={clip.mp4} type="video/mp4" />
        </video>
      ))}

      {/* Indicator dots — quiet print-magazine reference, bottom-centre */}
      <div
        aria-hidden
        className="absolute bottom-6 md:bottom-10 left-1/2 -translate-x-1/2 flex items-center gap-2.5"
      >
        {CLIPS.map((_, i) => (
          <span
            key={i}
            className="h-px transition-all ease-out"
            style={{
              width: i === index ? 32 : 16,
              background: i === index ? "rgba(250,248,243,0.85)" : "rgba(250,248,243,0.3)",
              transitionDuration: `${CROSSFADE_MS}ms`,
            }}
          />
        ))}
      </div>
    </section>
  );
}
