"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useInView } from "motion/react";
import SplitType from "split-type";

type Props = {
  children: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  className?: string;
  /** Stagger between characters (seconds). Default 0.022s — fast cascade. */
  stagger?: number;
  /** Whole-block delay before the cascade begins (seconds). */
  delay?: number;
  /** Split granularity: "chars" (default) or "words". */
  split?: "chars" | "words";
};

/**
 * SplitText — per-character (or per-word) reveal driven by split-type.
 *
 * Each glyph rises from y:24, opacity:0 → y:0, opacity:1 with a soft
 * ease-out-expo curve. Honours prefers-reduced-motion (renders plain text).
 */
export default function SplitText({
  children,
  as: Tag = "span",
  className,
  stagger = 0.022,
  delay = 0,
  split = "chars",
}: Props) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const [parts, setParts] = useState<string[]>([]);

  useEffect(() => {
    if (reduced) return;
    // Run split-type only to extract chars; we render with React rather than
    // letting split-type mutate the DOM. This keeps SSR + hydration clean.
    const tmp = document.createElement("div");
    tmp.textContent = children;
    new SplitType(tmp, { types: split === "chars" ? "chars" : "words" });
    const collection = tmp.querySelectorAll(split === "chars" ? ".char" : ".word");
    setParts(Array.from(collection).map((el) => el.textContent ?? ""));
  }, [children, split, reduced]);

  if (reduced || parts.length === 0) {
    return (
      <Tag ref={ref as React.RefObject<HTMLElement & HTMLHeadingElement>} className={className}>
        {children}
      </Tag>
    );
  }

  return (
    <Tag
      ref={ref as React.RefObject<HTMLElement & HTMLHeadingElement>}
      className={className}
      aria-label={children}
    >
      <span aria-hidden className="inline-block">
        {parts.map((part, i) => (
          <span
            key={i}
            className="inline-block overflow-hidden align-baseline"
            style={part === " " ? { whiteSpace: "pre" } : undefined}
          >
            <motion.span
              className="inline-block"
              initial={{ y: "115%", opacity: 0 }}
              animate={inView ? { y: "0%", opacity: 1 } : { y: "115%", opacity: 0 }}
              transition={{
                duration: 0.85,
                delay: delay + i * stagger,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {part === " " ? " " : part}
            </motion.span>
          </span>
        ))}
      </span>
    </Tag>
  );
}
