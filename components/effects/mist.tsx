"use client";

import { useEffect, useRef } from "react";

/**
 * Subtle scenting-mist canvas effect. Renders a small set of slow-drifting
 * gaussian "puffs" that swell and dissipate — evoking the product's cold-air
 * diffusion without ever looking like a screensaver. Honours reduced-motion.
 *
 * Performance: capped DPR, only animates when visible, ~30fps.
 */
export default function Mist({
  className,
  intensity = 0.18,
  color = "255, 245, 230",
}: {
  className?: string;
  intensity?: number;
  color?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number | null>(null);
  const visibleRef = useRef(true);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = 0;
    let height = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    type Puff = { x: number; y: number; r: number; vx: number; vy: number; life: number; max: number };
    const puffs: Puff[] = [];

    const spawn = (n = 1) => {
      for (let i = 0; i < n; i++) {
        puffs.push({
          x: width * (0.3 + Math.random() * 0.4),
          y: height * (0.55 + Math.random() * 0.25),
          r: 30 + Math.random() * 50,
          vx: (Math.random() - 0.5) * 0.18,
          vy: -0.18 - Math.random() * 0.14,
          life: 0,
          max: 320 + Math.random() * 180,
        });
      }
    };

    const draw = () => {
      if (!visibleRef.current) {
        rafRef.current = requestAnimationFrame(draw);
        return;
      }
      ctx.clearRect(0, 0, width, height);
      if (puffs.length < 6 && Math.random() < 0.04) spawn(1);

      for (let i = puffs.length - 1; i >= 0; i--) {
        const p = puffs[i];
        p.life += 1;
        p.x += p.vx;
        p.y += p.vy;
        p.r *= 1.004;

        const t = p.life / p.max;
        const alpha = (t < 0.2 ? t / 0.2 : 1 - (t - 0.2) / 0.8) * intensity;
        if (alpha <= 0 || p.life >= p.max) {
          puffs.splice(i, 1);
          continue;
        }

        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r);
        grad.addColorStop(0, `rgba(${color}, ${alpha})`);
        grad.addColorStop(1, `rgba(${color}, 0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      rafRef.current = requestAnimationFrame(draw);
    };

    resize();
    spawn(4);
    rafRef.current = requestAnimationFrame(draw);

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const io = new IntersectionObserver(
      ([entry]) => {
        visibleRef.current = entry.isIntersecting;
      },
      { threshold: 0 },
    );
    io.observe(canvas);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      ro.disconnect();
      io.disconnect();
    };
  }, [color, intensity]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className={`pointer-events-none ${className ?? ""}`}
    />
  );
}
