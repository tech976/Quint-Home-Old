"use client";

import Link from "next/link";
import { useState } from "react";
import Container from "@/components/shared/container";
import Reveal from "@/components/motion/reveal";
import {
  BigSerifTitle,
  FullBleedImage,
  ScentMoodTile,
  SectionLabel,
} from "@/components/sensorial";
import { SCENTS } from "@/lib/data/scents";

/**
 * Section 04 — Featured fragrances.
 *
 * Four hero scent mood tiles (3:4, already taller than the previous square
 * crop) — two hotel-credential, two signature. Beneath the tiles, a
 * full-bleed wax-seal moment carries the "sealed by hand" idea visually
 * rather than typographically.
 */
const FEATURED_HANDLES = [
  "grand-lobby-hilton",
  "the-carlton-room",
  "petrichor",
  "temple-dusk",
] as const;

export default function FeaturedScents() {
  const featured = FEATURED_HANDLES.map((handle) =>
    SCENTS.find((scent) => scent.handle === handle),
  ).filter((scent): scent is (typeof SCENTS)[number] => Boolean(scent));

  return (
    <section className="section-padding bg-white">
      <Container size="wide">
        <Reveal>
          <header className="max-w-3xl mb-14 md:mb-20">
            <SectionLabel number="04" label="Featured fragrances" />
            <BigSerifTitle as="h2" size="xl" className="mt-7">
              {"Nine scents. *Two of them, hotel-borrowed.*"}
            </BigSerifTitle>
          </header>
        </Reveal>

        {/* FOUR FEATURED TILES — larger 3:4 aspect, image carries the row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {featured.map((scent, i) => (
            <Reveal key={scent.id} delay={i * 0.05}>
              <FeaturedTile
                handle={scent.handle}
                title={scent.title}
                credential={scent.credentialBadge}
                notes={
                  scent.scentNotes
                    ? [
                        ...scent.scentNotes.top,
                        ...scent.scentNotes.heart,
                        ...scent.scentNotes.base,
                      ]
                    : []
                }
              />
            </Reveal>
          ))}
        </div>

        {/* CTA — quiet link before the seal moment */}
        <Reveal>
          <div className="mt-14 md:mt-16 flex justify-center">
            <Link
              href="/shop?category=oil"
              className="group inline-flex items-center gap-3 text-[10px] tracking-[0.32em] uppercase text-charcoal hover:text-clay transition-colors duration-300"
            >
              <span className="inline-block h-px w-8 bg-current transition-all duration-500 group-hover:w-12" />
              Browse all nine
              <span aria-hidden>→</span>
            </Link>
          </div>
        </Reveal>
      </Container>

      {/* SEALED BY HAND — full-bleed wax-seal moment */}
      <Reveal>
        <div className="mt-20 md:mt-28">
          <FullBleedImage
            src="/brand/mockups/01.jpeg"
            alt="An amber Quint Home bottle sealed with hot wax bearing the monogram"
            aspect="wide"
            eyebrow="Each bottle, sealed by hand"
            headline="Sealed *by hand.*"
            caption="The small ceremony before the first pour"
            overlayAlign="bottom-left"
            dim="strong"
          />
        </div>
      </Reveal>
    </section>
  );
}

/**
 * Single featured scent tile with hover veil that reveals scent notes.
 */
function FeaturedTile({
  handle,
  title,
  credential,
  notes,
}: {
  handle: string;
  title: string;
  credential?: string;
  notes: string[];
}) {
  const [hover, setHover] = useState(false);

  return (
    <Link
      href={`/products/${handle}`}
      className="group relative block"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocus={() => setHover(true)}
      onBlur={() => setHover(false)}
    >
      <div className="relative overflow-hidden">
        <ScentMoodTile handle={handle} title={title} />

        {/* Veil with notes — fades in on hover */}
        <div
          aria-hidden={!hover}
          className={`absolute inset-0 flex items-end p-5 md:p-6 transition-opacity duration-500
                      ${hover ? "opacity-100" : "opacity-0"}`}
          style={{
            background:
              "linear-gradient(to top, rgba(41,51,41,0.78) 0%, rgba(41,51,41,0.35) 55%, rgba(41,51,41,0) 100%)",
          }}
        >
          <div className="text-ivory">
            {credential ? (
              <p className="text-[10px] tracking-[0.32em] uppercase text-clay">
                {credential}
              </p>
            ) : null}
            <p className="font-display mt-2 text-[18px] md:text-[22px] leading-[1.15] tracking-[-0.014em]">
              {title}
            </p>
            {notes.length ? (
              <p className="mt-3 text-[10px] tracking-[0.22em] uppercase text-ivory/75 leading-[1.7]">
                {notes.join(" · ")}
              </p>
            ) : null}
          </div>
        </div>
      </div>

      <div className="mt-4 flex items-baseline justify-between gap-4">
        <p className="text-[10px] tracking-[0.32em] uppercase text-charcoal-soft">
          {credential ?? "Signature"}
        </p>
        <span
          className="text-[10px] tracking-[0.32em] uppercase text-charcoal-soft group-hover:text-clay transition-colors duration-300"
          aria-hidden
        >
          Discover →
        </span>
      </div>
    </Link>
  );
}
