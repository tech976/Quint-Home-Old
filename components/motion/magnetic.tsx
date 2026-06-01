"use client";

import { useRef, type ReactNode } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "motion/react";

type Props = {
  children: ReactNode;
  className?: string;
  /** Magnetic strength (0–1). 0.25 is restrained and brand-true. */
  strength?: number;
};

/**
 * Magnetic — cursor-attracted micro-translate on hover. Subtle by default.
 * Tracks pointer relative to bounding box, applies spring-eased translate.
 * Resets to centre when cursor leaves. Reduced-motion: no-op wrapper.
 */
export default function Magnetic({ children, className, strength = 0.25 }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 16, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 200, damping: 16, mass: 0.6 });

  if (reduced) {
    return <span className={className}>{children}</span>;
  }

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = e.clientX - (rect.left + rect.width / 2);
    const py = e.clientY - (rect.top + rect.height / 2);
    x.set(px * strength);
    y.set(py * strength);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <span
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={reset}
      className={`inline-block ${className ?? ""}`}
    >
      <motion.span style={{ x: sx, y: sy }} className="inline-block">
        {children}
      </motion.span>
    </span>
  );
}
