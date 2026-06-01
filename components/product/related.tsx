import Link from "next/link";
import Image from "next/image";
import Container from "@/components/shared/container";
import Reveal from "@/components/motion/reveal";
import {
  BigSerifTitle,
  Marquee,
  ScentMoodTile,
} from "@/components/sensorial";
import { formatINR } from "@/lib/utils";
import type { Product } from "@/lib/shopify/types";

type Props = {
  products: Product[];
  title: string;
};

/**
 * "Other fragrances" / "Also in the range" panel.
 *
 * Matches the shop grid card style — eyebrow + serif title + price on a
 * single baseline, ScentMoodTile fallback for oils without imagery.
 * A slow Marquee underneath the title carries the supporting words.
 */
export default function Related({ products, title }: Props) {
  if (products.length === 0) return null;

  const isOilSet = products[0]?.category === "oil";
  const marqueeItems = isOilSet
    ? products.map((p) => p.title)
    : ["Waterless", "Silent", "Scheduled", "Considered", "Designed to sit"];

  return (
    <section className="section-padding bg-white">
      <Container size="wide">
        <Reveal>
          <header className="max-w-3xl mb-10 md:mb-14">
            <BigSerifTitle as="h2" size="lg">
              {title}
            </BigSerifTitle>
          </header>
        </Reveal>

        <Reveal>
          <div className="border-y border-line-soft py-3 mb-12 md:mb-16">
            <Marquee
              items={marqueeItems}
              variant="eyebrow"
              duration={80}
            />
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-14">
          {products.slice(0, 4).map((p, i) => (
            <Reveal key={p.id} delay={i * 0.06}>
              <RelatedCard product={p} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

function RelatedCard({ product }: { product: Product }) {
  const isOil = product.category === "oil";
  const usingPlaceholder =
    isOil &&
    (!product.images[0] ||
      product.images[0].url.endsWith(".svg") ||
      product.images[0].url.includes("/placeholders/"));

  const eyebrow = isOil
    ? product.oilTier === "hotel-credential"
      ? "Fragrance Oil · Hotel Credential"
      : "Fragrance Oil · 100ml"
    : product.diffuserTier === "premium"
      ? "Diffuser · Premium"
      : "Diffuser · Entry";

  return (
    <Link href={`/products/${product.handle}`} className="group block">
      <div className="relative aspect-[4/5] overflow-hidden bg-paper border border-line-soft">
        {usingPlaceholder ? (
          <ScentMoodTile
            handle={product.handle}
            title={product.title}
            className="!aspect-auto h-full"
          />
        ) : (
          product.images[0] && (
            <Image
              src={product.images[0].url}
              alt={product.images[0].alt}
              fill
              sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover transition-transform duration-[800ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
            />
          )
        )}
        {product.credentialBadge && (
          <span className="absolute bottom-4 left-4 z-10 eyebrow-pill bg-ivory text-clay border-clay/40">
            {product.credentialBadge}
          </span>
        )}
      </div>
      <div className="mt-5">
        <p className="eyebrow">{eyebrow}</p>
        <div className="mt-2 flex items-baseline justify-between gap-4">
          <h3 className="font-display text-[17px] leading-[1.2] tracking-[-0.012em] text-charcoal">
            {product.title}
          </h3>
          <span className="font-display text-[15px] text-charcoal-soft shrink-0">
            {formatINR(product.price.amount)}
          </span>
        </div>
        <p className="mt-2 text-[12px] text-charcoal-soft leading-[1.6]">
          {product.subtitle}
        </p>
      </div>
    </Link>
  );
}
