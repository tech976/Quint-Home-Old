"use client";

import Link from "next/link";
import Container from "@/components/shared/container";
import Reveal from "@/components/motion/reveal";
import {
  BigSerifTitle,
  HoverImageSwap,
  SectionLabel,
} from "@/components/sensorial";
import { formatINR } from "@/lib/utils";

/**
 * Section 02 — The Range.
 *
 * Five products, five editorial spreads. Each row is image-dominant —
 * col-8 image / col-3 copy / col-1 gap — and the lead photograph uses
 * HoverImageSwap, cross-fading from a product hero to a lifestyle or
 * detail shot of the same device.
 */

type Img = {
  src: string;
  alt: string;
  fit?: "contain" | "cover";
  imageFocus?: string;
};

type Spread = {
  handle: string;
  numeral: string;
  sku: string;
  title: string;
  tier: string;
  coverage: string;
  price: number;
  /** One-sentence editorial line — italic-clay emphasis via `*…*`. */
  line: string;
  primary: Img;
  secondary: Img;
};

const SPREADS: Spread[] = [
  {
    handle: "studio-diffuser",
    numeral: "I",
    sku: "A815",
    title: "The Studio",
    tier: "Entry · plug-in",
    coverage: "Up to 200 sq ft",
    price: 14999,
    line: "A discreet rotating wall-plug for the rooms that *don't ask for a centrepiece.*",
    primary: {
      src: "/brand/mockups/09.jpg",
      alt: "The Studio on a bedside table in a sage-panelled bedroom",
      fit: "cover",
    },
    secondary: {
      src: "/images/lifestyle/scene-bedside-sleep.jpg",
      alt: "The Studio at the bedside, late-night reading lamp glow",
      fit: "cover",
    },
  },
  {
    handle: "linen-diffuser",
    numeral: "II",
    sku: "A974",
    title: "The Linen",
    tier: "Cordless · fabric",
    coverage: "Up to 350 sq ft",
    price: 17999,
    line: "A soft, fabric-sleeved cylinder you can carry *from sideboard to bedside.*",
    primary: {
      src: "/images/diffusers/linen/lifestyle-tea.jpg",
      alt: "The Linen on a sunlit tea-table with a warm amber base glow",
      fit: "cover",
    },
    secondary: {
      src: "/images/diffusers/linen/in-room.jpg",
      alt: "The Linen at home in a quiet living room, fabric warm against linen walls",
      fit: "cover",
    },
  },
  {
    handle: "vesper-diffuser",
    numeral: "III",
    sku: "A-T370",
    title: "The Vesper",
    tier: "Bedside · display",
    coverage: "Up to 250 sq ft",
    price: 19999,
    line: "A black bedside cube with a soft time display, designed for the *room you wake in.*",
    primary: {
      src: "/images/diffusers/vesper/left-angle.png",
      alt: "The Vesper bedside cube, three-quarter view with LED display lit",
      fit: "contain",
    },
    secondary: {
      src: "/images/diffusers/vesper/scene-1.jpg",
      alt: "The Vesper in a darkened bedroom, the display reading softly in the half-light",
      fit: "cover",
    },
  },
  {
    handle: "atelier-diffuser",
    numeral: "IV",
    sku: "A-T302",
    title: "The Atelier",
    tier: "Premium · tower",
    coverage: "Up to 500+ sq ft",
    price: 22999,
    line: "A sculpted dual-chamber tower with two amber bottles, for *living rooms and open plans.*",
    primary: {
      src: "/images/diffusers/atelier/light-on.jpg",
      alt: "The Atelier illuminated, warm champagne base aglow",
      fit: "cover",
      imageFocus: "center 25%",
    },
    secondary: {
      src: "/brand/mockups/07.jpg",
      alt: "The Atelier on a console beside a soft armchair, evening lamplight",
      fit: "cover",
    },
  },
  {
    handle: "voyage-diffuser",
    numeral: "V",
    sku: "A326",
    title: "The Voyage",
    tier: "Portable · aluminium",
    coverage: "Up to 400 sq ft",
    price: 24999,
    line: "Aerospace-grade aluminium, cordless, a 100-hour battery — for *the rooms you visit.*",
    primary: {
      src: "/images/diffusers/voyage/hero-4.jpg",
      alt: "The Voyage in gold finish, oil bottle being placed by hand",
      fit: "contain",
    },
    secondary: {
      src: "/images/diffusers/voyage/gold-machine.jpg",
      alt: "The Voyage in gold, an aerospace-grade aluminium body shot in the studio",
      fit: "cover",
    },
  },
];

export default function Range() {
  return (
    <section className="section-padding bg-white">
      <Container size="wide">
        {/* SECTION HEADER */}
        <Reveal>
          <header className="max-w-3xl mb-20 md:mb-28">
            <SectionLabel number="02" label="The Range" />
            <BigSerifTitle as="h2" size="xl" className="mt-7">
              {"Five devices. *One for each kind of room.*"}
            </BigSerifTitle>
            <p className="mt-7 text-[14px] md:text-[15px] leading-[1.85] text-charcoal-soft max-w-[60ch]">
              Some live with one. Many live with two — a Studio in the hallway,
              an Atelier in the drawing room. The range is built to be combined.
            </p>
          </header>
        </Reveal>

        {/* SPREADS — five alternating editorial rows */}
        <ol className="divide-y divide-line-soft">
          {SPREADS.map((spread, i) => (
            <Spread key={spread.handle} spread={spread} flipped={i % 2 === 1} />
          ))}
        </ol>

        {/* CLOSING — browse all */}
        <Reveal>
          <div className="mt-16 md:mt-20 flex justify-center">
            <Link
              href="/shop?category=diffuser"
              className="group inline-flex items-center gap-3 text-[10px] tracking-[0.32em] uppercase text-charcoal hover:text-clay transition-colors duration-300"
            >
              <span className="inline-block h-px w-8 bg-current transition-all duration-500 group-hover:w-12" />
              Browse the full range
              <span aria-hidden>→</span>
            </Link>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

/**
 * One editorial spread. 12-col grid, image col-8, copy col-3 with a col-1 gap.
 * `flipped` swaps the column order on desktop so rows alternate sides.
 * Image is a HoverImageSwap — primary fades to secondary on hover.
 */
function Spread({ spread, flipped }: { spread: Spread; flipped: boolean }) {
  return (
    <li>
      <Reveal>
        <Link
          href={`/products/${spread.handle}`}
          className="group block py-14 md:py-20 lg:py-24"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-10 lg:gap-x-10 items-center">
            {/* IMAGE — col-8 (image-dominant) */}
            <div
              className={`lg:col-span-8 ${
                flipped ? "lg:order-2 lg:col-start-5" : "lg:order-1"
              }`}
            >
              <HoverImageSwap
                primary={spread.primary}
                secondary={spread.secondary}
                aspect="video"
              />
            </div>

            {/* COPY — col-3 (text becomes the caption) */}
            <div
              className={`lg:col-span-3 ${
                flipped ? "lg:order-1 lg:col-start-2" : "lg:order-2"
              }`}
            >
              {/* Numeral + SKU strip */}
              <div className="flex items-baseline gap-5">
                <span className="font-display text-clay text-[36px] md:text-[44px] leading-none tabular-nums tracking-[-0.02em]">
                  {spread.numeral}
                </span>
                <span className="text-[10px] tracking-[0.32em] uppercase text-charcoal-soft">
                  {spread.sku}
                </span>
              </div>

              {/* Title */}
              <h3 className="font-display font-light mt-7 text-[30px] md:text-[38px] leading-[1.04] tracking-[-0.018em] text-charcoal">
                {spread.title}
              </h3>

              {/* Editorial line with italic-clay emphasis */}
              <p className="mt-5 font-display font-light text-[16px] md:text-[18px] leading-[1.4] text-charcoal-soft max-w-[30ch]">
                {renderEmphasis(spread.line)}
              </p>

              {/* Specs strip */}
              <dl className="mt-9 grid grid-cols-2 gap-y-2 max-w-[30ch] text-[10px] tracking-[0.18em] uppercase">
                <dt className="text-charcoal-soft">Tier</dt>
                <dd className="text-charcoal text-right">{spread.tier}</dd>
                <dt className="text-charcoal-soft">Coverage</dt>
                <dd className="text-charcoal text-right">{spread.coverage}</dd>
                <dt className="text-charcoal-soft">Price</dt>
                <dd className="text-charcoal text-right tabular-nums">
                  {formatINR(spread.price)}
                </dd>
              </dl>

              {/* CTA */}
              <span className="mt-9 inline-flex items-center gap-3 text-[10px] tracking-[0.32em] uppercase text-charcoal group-hover:text-clay transition-colors duration-500">
                <span className="inline-block h-px w-6 bg-current transition-all duration-500 group-hover:w-12" />
                Discover
                <span className="transition-transform duration-500 group-hover:translate-x-1">
                  →
                </span>
              </span>
            </div>
          </div>
        </Link>
      </Reveal>
    </li>
  );
}

/** Parse `*italic clay emphasis*` runs inline. */
function renderEmphasis(input: string) {
  return input.split(/(\*[^*]+\*)/g).map((token, i) => {
    if (token.startsWith("*") && token.endsWith("*") && token.length >= 2) {
      return (
        <span key={i} className="italic text-earth">
          {token.slice(1, -1)}
        </span>
      );
    }
    return <span key={i}>{token}</span>;
  });
}
