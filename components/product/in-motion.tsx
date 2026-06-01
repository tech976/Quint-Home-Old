"use client";

import { useEffect, useRef } from "react";
import Container from "@/components/shared/container";
import Reveal from "@/components/motion/reveal";
import { BigSerifTitle, SectionLabel } from "@/components/sensorial";

type Clip = {
  mp4: string;
  webm?: string;
  poster?: string;
};

type Props = {
  /**
   * Horizontal hero clip — the device in slow operation, in a 16:9 frame.
   * Required.
   */
  operation: Clip & { caption?: string };
  /**
   * Optional vertical phone-style feature clip — the spill-proof reel,
   * the bottle change, anything that reads natively in 9:16. When present
   * the layout becomes asymmetric (8/4); when absent the operation video
   * spans the full container width and the right column shows a calm
   * caption block instead.
   */
  feature?: Clip & { label: string; body: string };
  /** Section number for the eyebrow. Default "07". */
  number?: string;
  /** Section label text. Default "In motion". */
  label?: string;
  /**
   * Big serif headline. Supports `*italic clay emphasis*`.
   * Default "Watch it *quietly work.*"
   */
  title?: string;
};

/**
 * In motion — a cinema-grade video band for diffuser PDPs.
 *
 * Deep void surface, generous breathing room, autoplay-muted-loop video.
 * When a portrait feature clip is supplied the layout splits 8/4 so the
 * phone-aspect reel sits alongside the horizontal operation video — both
 * play at once, paused automatically when the section scrolls off-screen.
 */
export default function InMotion({
  operation,
  feature,
  number = "07",
  label = "In motion",
  title = "Watch it *quietly work.*",
}: Props) {
  const opRef = useRef<HTMLVideoElement | null>(null);
  const ftRef = useRef<HTMLVideoElement | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);

  // Pause videos when the section leaves the viewport (saves CPU + battery).
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const videos = [opRef.current, ftRef.current].filter(
      (v): v is HTMLVideoElement => Boolean(v),
    );

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          videos.forEach((v) =>
            v.play().catch(() => {
              /* autoplay rules may block — ignore */
            }),
          );
        } else {
          videos.forEach((v) => v.pause());
        }
      },
      { threshold: 0.1 },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative bg-void text-ivory overflow-hidden"
    >
      <Container size="wide" className="pt-20 md:pt-28 pb-20 md:pb-28">
        <Reveal>
          <header className="max-w-2xl mb-12 md:mb-16">
            <p className="text-[10px] tracking-[0.32em] uppercase text-ivory/55">
              <span className="text-clay">{number}</span>
              <span className="mx-2 text-clay/40">/</span>
              {label}
            </p>
            <h2 className="display-xl mt-7 !text-ivory">
              {renderEmphasis(title)}
            </h2>
          </header>
        </Reveal>

        <div
          className={
            feature
              ? "grid grid-cols-1 lg:grid-cols-12 gap-y-8 lg:gap-x-8 items-start"
              : "grid grid-cols-1 lg:grid-cols-12 gap-y-8 lg:gap-x-8 items-start"
          }
        >
          {/* HORIZONTAL OPERATION CLIP — main cinema */}
          <Reveal className={feature ? "lg:col-span-8" : "lg:col-span-9"}>
            <figure className="relative aspect-[16/9] w-full overflow-hidden bg-charcoal">
              <video
                ref={opRef}
                aria-hidden
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                poster={operation.poster}
                className="absolute inset-0 h-full w-full object-cover"
              >
                {operation.webm ? (
                  <source src={operation.webm} type="video/webm" />
                ) : null}
                <source src={operation.mp4} type="video/mp4" />
              </video>
              {/* Soft inner vignette so the caption reads cleanly */}
              <span
                aria-hidden
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    "linear-gradient(to bottom, rgba(41,51,41,0) 50%, rgba(41,51,41,0.45) 100%)",
                }}
              />
              <figcaption className="absolute bottom-4 left-4 md:bottom-6 md:left-6 inline-flex items-center gap-2 text-[10px] tracking-[0.32em] uppercase text-ivory/85">
                <span aria-hidden className="block h-1 w-1 rounded-full bg-clay animate-pulse" />
                {operation.caption ?? "Operation · live"}
              </figcaption>
            </figure>
          </Reveal>

          {/* SECONDARY — vertical reel OR a calm caption block */}
          {feature ? (
            <Reveal delay={0.06} className="lg:col-span-4">
              <figure className="relative aspect-[9/16] w-full overflow-hidden bg-charcoal max-h-[640px]">
                <video
                  ref={ftRef}
                  aria-hidden
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  poster={feature.poster}
                  className="absolute inset-0 h-full w-full object-cover"
                >
                  {feature.webm ? (
                    <source src={feature.webm} type="video/webm" />
                  ) : null}
                  <source src={feature.mp4} type="video/mp4" />
                </video>
                <span
                  aria-hidden
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      "linear-gradient(to bottom, rgba(41,51,41,0) 55%, rgba(41,51,41,0.6) 100%)",
                  }}
                />
                <figcaption className="absolute bottom-4 left-4 right-4 text-[10px] tracking-[0.32em] uppercase text-ivory/85">
                  <span className="block">{feature.label}</span>
                </figcaption>
              </figure>
              <p className="mt-5 text-[13px] md:text-[14px] leading-[1.85] text-ivory/65 max-w-[34ch]">
                {feature.body}
              </p>
            </Reveal>
          ) : (
            <Reveal delay={0.06} className="lg:col-span-3">
              <p className="text-[10px] tracking-[0.32em] uppercase text-ivory/55 mb-4">
                <span className="text-clay">·</span>
                <span className="mx-2 text-clay/40">/</span>
                Cold-air, silent
              </p>
              <p className="text-[14px] md:text-[15px] leading-[1.85] text-ivory/70 max-w-[34ch]">
                Cold-air nebulization — no water gurgle, no fan whir. The mist
                comes out dry; the oil leaves the bottle as it entered, without
                dilution.
              </p>
            </Reveal>
          )}
        </div>
      </Container>
    </section>
  );
}

/**
 * Tiny inline parser for `*italic clay emphasis*` runs inside the headline.
 * (Same convention as <BigSerifTitle />, but inlined so we can render onto
 * an ivory base without nesting a charcoal default.)
 */
function renderEmphasis(input: string) {
  const tokens = input.split(/(\*[^*]+\*)/g);
  return tokens.map((token, i) => {
    if (token.startsWith("*") && token.endsWith("*") && token.length >= 2) {
      return (
        <span key={i} className="italic font-light text-clay">
          {token.slice(1, -1)}
        </span>
      );
    }
    return <span key={i}>{token}</span>;
  });
}

// Re-export the design-system primitives that consumers will pair with this
// component, just so PDPs can grab everything from one import if desired.
export { BigSerifTitle, SectionLabel };
