"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

type Direction = "up" | "right" | "scale" | "fade";

type Props = {
  children: ReactNode;
  delay?: number;
  direction?: Direction;
  className?: string;
  amount?: number; // viewport amount before triggering
};

const variants = {
  up: { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0 } },
  right: { hidden: { opacity: 0, x: -24 }, show: { opacity: 1, x: 0 } },
  scale: { hidden: { opacity: 0, scale: 0.98 }, show: { opacity: 1, scale: 1 } },
  fade: { hidden: { opacity: 0 }, show: { opacity: 1 } },
};

/**
 * Brand-restrained reveal: slow, soft easing — no spring, no overshoot.
 * Honours prefers-reduced-motion (returns children unanimated).
 */
export default function Reveal({
  children,
  delay = 0,
  direction = "up",
  className,
  amount = 0.2,
}: Props) {
  const reduced = useReducedMotion();
  if (reduced) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount }}
      variants={variants[direction]}
      transition={{
        duration: 0.9,
        delay,
        ease: [0.22, 1, 0.36, 1], // soft ease-out-expo-ish
      }}
    >
      {children}
    </motion.div>
  );
}
