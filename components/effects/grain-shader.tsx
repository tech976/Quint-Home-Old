"use client";

import { useEffect, useRef } from "react";

const VERT = /* glsl */ `
attribute vec2 aPos;
varying vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`;

const FRAG = /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform float uTime;
uniform vec2 uRes;

// Cheap value-noise (Inigo Quilez)
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }
float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i + vec2(0,0)), hash(i + vec2(1,0)), u.x),
             mix(hash(i + vec2(0,1)), hash(i + vec2(1,1)), u.x), u.y);
}

void main() {
  vec2 uv = vUv;

  // Slow flowing warmth — clay → earth blend, scrolled by time
  float n1 = noise(uv * 2.2 + vec2(uTime * 0.06, uTime * 0.04));
  float n2 = noise(uv * 4.0 - vec2(uTime * 0.03, uTime * 0.05));
  float blend = smoothstep(0.2, 0.85, n1 * 0.6 + n2 * 0.4);

  // Brand palette
  vec3 voidC = vec3(0.16, 0.20, 0.16);     // Verdant Void
  vec3 clayC = vec3(0.76, 0.35, 0.15);     // Solar Clay
  vec3 earthC = vec3(0.43, 0.16, 0.08);    // Rammed Earth

  vec3 col = mix(voidC, mix(earthC, clayC, blend), blend * 0.7);

  // Film grain
  float g = hash(uv * uRes + uTime * 100.0);
  col += (g - 0.5) * 0.06;

  // Vignette toward the seam (right edge where text lives)
  float vig = smoothstep(0.4, 0.0, distance(uv, vec2(0.18, 0.55)));
  col = mix(col, voidC, vig * 0.45);

  gl_FragColor = vec4(col, 1.0);
}
`;

/**
 * GrainShader — full-bleed animated noise + warmth.
 * Renders behind the hero text panel. Pauses when off-screen.
 * No-op when prefers-reduced-motion is set; renders a static gradient instead.
 */
export default function GrainShader({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number | null>(null);
  const visibleRef = useRef(true);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const gl = canvas.getContext("webgl", { antialias: false, premultipliedAlpha: false });
    if (!gl) return;

    const compile = (type: number, src: string) => {
      const sh = gl.createShader(type)!;
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
        // eslint-disable-next-line no-console
        console.warn("shader compile error", gl.getShaderInfoLog(sh));
      }
      return sh;
    };

    const program = gl.createProgram()!;
    gl.attachShader(program, compile(gl.VERTEX_SHADER, VERT));
    gl.attachShader(program, compile(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(program);
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW,
    );
    const aPos = gl.getAttribLocation(program, "aPos");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const uTime = gl.getUniformLocation(program, "uTime");
    const uRes = gl.getUniformLocation(program, "uRes");

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uRes, canvas.width, canvas.height);
    };
    resize();

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const io = new IntersectionObserver(
      ([entry]) => {
        visibleRef.current = entry.isIntersecting;
      },
      { threshold: 0 },
    );
    io.observe(canvas);

    let last = 0;
    const start = performance.now();
    const render = (t: number) => {
      // ~30 fps cap to be polite
      if (visibleRef.current && t - last >= 33) {
        last = t;
        gl.uniform1f(uTime, (t - start) / 1000);
        gl.drawArrays(gl.TRIANGLES, 0, 6);
      }
      rafRef.current = requestAnimationFrame(render);
    };
    rafRef.current = requestAnimationFrame(render);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      ro.disconnect();
      io.disconnect();
      gl.deleteProgram(program);
      gl.deleteBuffer(buffer);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden
      className={`pointer-events-none ${className ?? ""}`}
    />
  );
}
