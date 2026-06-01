"use client";

import { useEffect, type ReactNode } from "react";
import Lenis from "lenis";

/**
 * Global smooth-scroll provider.
 *
 * Why Lenis over Locomotive Scroll:
 *  - Sets native scrollTop (not a transform on a wrapper), so position:sticky,
 *    scroll-snap, focus rings, anchors, and Motion's `useScroll` all keep working.
 *  - ~5KB. Locomotive is ~50KB+ and ships a different scroll model.
 *  - Honours prefers-reduced-motion natively.
 *
 * The raf() loop is bound to the page lifecycle; cleaned up on unmount.
 */
export default function LenisProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    // Lerp-based smoothing is dramatically more responsive than duration-based.
    // Higher lerp = snappier (catches up to native scroll faster).
    // 0.12 is the Awwwards-favourite middle ground: smooth, but the wheel
    // doesn't feel like it's swimming through molasses.
    const lenis = new Lenis({
      lerp: 0.12,
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.5,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
