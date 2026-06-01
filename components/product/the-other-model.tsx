import Image from "next/image";
import Link from "next/link";
import Container from "@/components/shared/container";
import Reveal from "@/components/motion/reveal";
import { BigSerifTitle, SectionLabel } from "@/components/sensorial";
import { formatINR } from "@/lib/utils";
import type { Product } from "@/lib/shopify/types";

type Differentiator = {
  current: string;
  other: string;
};

/**
 * Per-product "other model" pairing: who to surface as the alternate, and a
 * three-row differentiator table. With five SKUs we pair editorially — each
 * product points at the one that best widens the range for the reader.
 */
type Pairing = {
  otherHandle: string;
  coverage: Differentiator;
  placement: Differentiator;
  price: Differentiator;
};

const PAIRINGS: Record<string, Pairing> = {
  "atelier-diffuser": {
    otherHandle: "voyage-diffuser",
    coverage: { current: "500+ sq ft", other: "400 sq ft" },
    placement: { current: "Living rooms, open plans", other: "Weekend homes, hotel suites" },
    price: { current: "₹22,999", other: "₹24,999" },
  },
  "studio-diffuser": {
    otherHandle: "linen-diffuser",
    coverage: { current: "200 sq ft", other: "350 sq ft" },
    placement: { current: "Hallways, bedrooms, walk-ins", other: "Living rooms with movement" },
    price: { current: "₹14,999", other: "₹17,999" },
  },
  "linen-diffuser": {
    otherHandle: "atelier-diffuser",
    coverage: { current: "350 sq ft", other: "500+ sq ft" },
    placement: { current: "Living rooms with movement", other: "Open plans, larger drawing rooms" },
    price: { current: "₹17,999", other: "₹22,999" },
  },
  "vesper-diffuser": {
    otherHandle: "linen-diffuser",
    coverage: { current: "250 sq ft", other: "350 sq ft" },
    placement: { current: "Bedside, evening rooms", other: "Living rooms with movement" },
    price: { current: "₹19,999", other: "₹17,999" },
  },
  "voyage-diffuser": {
    otherHandle: "atelier-diffuser",
    coverage: { current: "400 sq ft (cordless)", other: "500+ sq ft (mains)" },
    placement: { current: "Weekend homes, hotel suites", other: "Open plans, drawing rooms" },
    price: { current: "₹24,999", other: "₹22,999" },
  },
};

/**
 * The other model — side-by-side editorial comparison band. Shown on diffuser
 * PDPs in place of the generic <Related /> grid (the diffuser category has
 * exactly one related product, so this surface treats it with weight).
 */
/**
 * Returns the editorial pairing handle for the given current product, or
 * `null` if there's no defined pairing. Use this to pick which product to
 * pass as `other` to <TheOtherModel />.
 */
export function getOtherHandle(currentHandle: string): string | null {
  return PAIRINGS[currentHandle]?.otherHandle ?? null;
}

export default function TheOtherModel({
  current,
  other,
}: {
  current: Product;
  other: Product;
}) {
  const pairing = PAIRINGS[current.handle];
  if (!pairing) return null;

  return (
    <section className="section-padding bg-paper">
      <Container size="wide">
        <Reveal>
          <header className="max-w-2xl mb-14 md:mb-20">
            <SectionLabel number="06" label="The range" />
            <BigSerifTitle as="h2" size="lg" className="mt-7">
              {"Five devices. *One for each kind of room.*"}
            </BigSerifTitle>
            <p className="mt-7 text-[14px] md:text-[15px] leading-[1.85] text-charcoal-soft max-w-[54ch]">
              Some homes live with two — the {current.title} where it belongs,
              the {other.title} for everywhere else. See the full five at the
              foot of the page.
            </p>
          </header>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Other model image — left, dominant */}
          <Reveal className="lg:col-span-7">
            <Link href={`/products/${other.handle}`} className="group block">
              <figure className="relative aspect-[4/5] w-full overflow-hidden bg-stardust-soft">
                <Image
                  src={other.images[0]?.url ?? "/brand/mockups/09.jpg"}
                  alt={other.images[0]?.alt ?? other.title}
                  fill
                  sizes="(min-width: 1024px) 58vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <span className="absolute top-5 left-5 inline-flex items-center gap-2 text-[10px] tracking-[0.32em] uppercase text-ivory/90">
                  <span aria-hidden className="block h-1 w-1 rounded-full bg-clay" />
                  {other.diffuserTier === "premium" ? "Premium" : "Entry"}
                </span>
              </figure>
            </Link>
          </Reveal>

          {/* Comparison + CTA */}
          <Reveal delay={0.08} className="lg:col-span-5">
            <p className="text-[10px] tracking-[0.32em] uppercase text-charcoal-soft">
              {other.diffuserTier === "premium" ? "Premium" : "Entry"} ·{" "}
              {formatINR(other.price.amount)}
            </p>
            <h3 className="font-display font-light mt-4 text-[32px] md:text-[40px] leading-[1.05] tracking-[-0.016em] text-charcoal">
              {other.title}
            </h3>
            <p className="mt-4 text-[14px] md:text-[15px] leading-[1.9] text-charcoal-soft max-w-[44ch]">
              {other.description}
            </p>

            {/* Side-by-side facts table */}
            <dl className="mt-10 divide-y divide-line-soft border-t border-line-soft">
              <Row label="Coverage" current={pairing.coverage.current} other={pairing.coverage.other} />
              <Row label="Placement" current={pairing.placement.current} other={pairing.placement.other} />
              <Row label="Price" current={pairing.price.current} other={pairing.price.other} />
            </dl>

            <Link
              href={`/products/${other.handle}`}
              className="group mt-10 inline-flex items-center gap-3 text-[10px] tracking-[0.32em] uppercase text-charcoal hover:text-clay transition-colors duration-300"
            >
              <span className="inline-block h-px w-8 bg-current transition-all duration-500 group-hover:w-12" />
              See the {other.title}
              <span aria-hidden>→</span>
            </Link>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

function Row({
  label,
  current,
  other,
}: {
  label: string;
  current: string;
  other: string;
}) {
  return (
    <div className="grid grid-cols-[110px_1fr_1fr] gap-4 md:gap-6 items-baseline py-5">
      <dt className="text-[10px] tracking-[0.32em] uppercase text-charcoal-soft">
        {label}
      </dt>
      <dd className="text-[13px] md:text-[14px] text-charcoal-soft/70 line-through decoration-line/40">
        {current}
      </dd>
      <dd className="text-[13px] md:text-[14px] text-charcoal">{other}</dd>
    </div>
  );
}
