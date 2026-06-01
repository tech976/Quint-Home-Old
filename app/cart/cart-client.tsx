"use client";

import Image from "next/image";
import Link from "next/link";
import Container from "@/components/shared/container";
import Button from "@/components/shared/button";
import Magnetic from "@/components/motion/magnetic";
import Reveal from "@/components/motion/reveal";
import {
  BigSerifTitle,
  ScentMoodTile,
  SectionLabel,
} from "@/components/sensorial";
import { useCart, type CartLine } from "@/lib/cart/use-cart";
import { formatINR } from "@/lib/utils";

export default function CartClient() {
  const { items, subtotal, updateQuantity, remove } = useCart();
  const hasItems = items.length > 0;
  const hasSubscription = items.some((line) => line.subscribe);

  if (!hasItems) {
    return (
      <>
        <section className="pt-20 md:pt-28 pb-16 md:pb-24 bg-ivory">
          <Container size="wide">
            <Reveal>
              <SectionLabel number="·" label="Your bag" />
            </Reveal>
            <Reveal delay={0.06}>
              <BigSerifTitle as="h1" size="xl" className="mt-8 max-w-3xl">
                {"Your bag *is empty.*"}
              </BigSerifTitle>
            </Reveal>
          </Container>
        </section>

        <section className="section-padding bg-white">
          <Container size="narrow" className="text-center">
            <Reveal>
              <p className="text-[14px] md:text-[15px] text-charcoal-soft leading-[1.85] max-w-[54ch] mx-auto">
                Begin with a diffuser, an oil, or one of the Hotel Credential
                fragrances drawn from rooms we admire.
              </p>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="mt-10 flex flex-wrap justify-center gap-3">
                <Magnetic strength={0.18}>
                  <Button href="/shop?category=diffuser" variant="primary">
                    Shop Diffusers
                  </Button>
                </Magnetic>
                <Button href="/shop?category=oil" variant="ghost">
                  Shop Fragrances
                </Button>
              </div>
            </Reveal>
          </Container>
        </section>

        <ClosingBand />
      </>
    );
  }

  return (
    <>
      {/* Warmth-pause header band */}
      <section className="pt-20 md:pt-28 pb-16 md:pb-24 bg-ivory">
        <Container size="wide">
          <Reveal>
            <SectionLabel number="·" label="Your bag" />
          </Reveal>
          <Reveal delay={0.06}>
            <BigSerifTitle as="h1" size="xl" className="mt-8 max-w-3xl">
              {"Your *selection.*"}
            </BigSerifTitle>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-8 text-[13px] md:text-[14px] text-charcoal-soft leading-[1.85] max-w-[54ch]">
              Review the room you&rsquo;re composing. Adjust, swap, or proceed
              to checkout when ready.
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="pt-12 md:pt-16 pb-24 bg-white">
        <Container size="wide">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-20">
            {/* Lines */}
            <ul className="md:col-span-7 border-t border-line">
              {items.map((line) => (
                <CartLineRow
                  key={line.id}
                  line={line}
                  onUpdate={(qty) => updateQuantity(line.id, qty)}
                  onRemove={() => remove(line.id)}
                />
              ))}
            </ul>

            {/* Summary */}
            <aside className="md:col-span-5">
              <div className="md:sticky md:top-28">
                <div className="border border-line p-8 md:p-10">
                  <SectionLabel number="·" label="Summary" />

                  <dl className="mt-7 space-y-4 text-[14px]">
                    <div className="flex items-baseline justify-between">
                      <dt className="text-charcoal-soft">Subtotal</dt>
                      <dd className="font-display text-[20px] text-charcoal">
                        {formatINR(subtotal)}
                      </dd>
                    </div>
                    <div className="flex items-baseline justify-between">
                      <dt className="text-charcoal-soft">Shipping</dt>
                      <dd className="text-[13px] text-charcoal-soft">
                        Calculated at checkout
                      </dd>
                    </div>
                  </dl>

                  {hasSubscription && (
                    <p className="mt-7 text-[12px] italic font-display-body leading-[1.7] text-mist-deep border-t border-line-soft pt-5">
                      Items marked Subscribe &amp; Save auto-deliver on your
                      chosen cadence at 10% off. Skip, swap, or cancel any time
                      from your account.
                    </p>
                  )}

                  <p className="mt-5 text-[11px] tracking-[0.04em] text-charcoal-soft leading-[1.7]">
                    Gift packaging available at checkout.
                  </p>

                  <div className="mt-8">
                    <Magnetic strength={0.18}>
                      <Button
                        variant="primary"
                        size="lg"
                        disabled
                        className="w-full"
                      >
                        Checkout
                      </Button>
                    </Magnetic>
                    <p className="mt-4 text-[11px] tracking-[0.14em] uppercase text-charcoal-soft/80 text-center">
                      Live checkout opens at launch.
                    </p>
                  </div>
                </div>

                <div className="mt-7 text-center">
                  <Link
                    href="/shop"
                    className="text-[11px] tracking-[0.22em] uppercase text-charcoal-soft hover:text-clay transition-colors"
                  >
                    Continue shopping →
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </Container>
      </section>

      <ClosingBand />
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Cart line row                                                        */
/* ------------------------------------------------------------------ */

function CartLineRow({
  line,
  onUpdate,
  onRemove,
}: {
  line: CartLine;
  onUpdate: (qty: number) => void;
  onRemove: () => void;
}) {
  const image = line.product.images[0];
  const usingPlaceholder =
    line.product.category === "oil" &&
    (!image ||
      image.url.endsWith(".svg") ||
      image.url.includes("/placeholders/"));

  const unit = line.product.price.amount;
  const lineTotal = line.subscribe
    ? Math.round(unit * line.quantity * 0.9)
    : unit * line.quantity;

  return (
    <li className="py-6 md:py-8 border-b border-line-soft">
      <div className="flex gap-5 md:gap-7">
        {/* Thumbnail */}
        <Link
          href={`/products/${line.product.handle}`}
          className="shrink-0 block bg-paper border border-line-soft overflow-hidden"
          aria-label={line.product.title}
        >
          <div className="w-24 h-24 md:w-[140px] md:h-[140px] relative">
            {usingPlaceholder ? (
              <ScentMoodTile
                handle={line.product.handle}
                title={line.product.title}
                className="!aspect-auto h-full"
              />
            ) : (
              image && (
                <Image
                  src={image.url}
                  alt={image.alt}
                  fill
                  sizes="140px"
                  className="object-cover"
                />
              )
            )}
          </div>
        </Link>

        {/* Body */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <p className="eyebrow">
                {line.product.category === "oil" ? "Fragrance Oil" : "Diffuser"}
              </p>
              <Link
                href={`/products/${line.product.handle}`}
                className="font-display mt-2 inline-block text-[20px] md:text-[22px] leading-[1.2] text-charcoal hover:text-clay transition-colors"
              >
                {line.product.title}
              </Link>
              <p className="mt-1.5 text-[12px] text-charcoal-soft leading-[1.5] max-w-md">
                {line.product.subtitle}
              </p>
              {line.subscribe && (
                <span className="mt-4 inline-flex items-center rounded-full border border-clay/50 text-clay px-3 py-1 text-[10px] tracking-[0.22em] uppercase">
                  Subscribe &amp; Save
                </span>
              )}
            </div>

            <div className="text-right shrink-0">
              <p className="font-display text-[18px] md:text-[19px] text-charcoal">
                {formatINR(lineTotal)}
              </p>
              {line.subscribe && (
                <p className="mt-1 text-[10px] text-charcoal-soft line-through">
                  {formatINR(unit * line.quantity)}
                </p>
              )}
              {line.quantity > 1 && !line.subscribe && (
                <p className="mt-1 text-[11px] text-charcoal-soft">
                  {formatINR(unit)} each
                </p>
              )}
            </div>
          </div>

          {/* Qty + remove */}
          <div className="mt-6 flex items-center justify-between">
            <QuantityStepper
              value={line.quantity}
              onChange={onUpdate}
              label={`Quantity for ${line.product.title}`}
            />
            <button
              type="button"
              onClick={onRemove}
              className="text-[11px] tracking-[0.22em] uppercase text-charcoal-soft hover:text-clay transition-colors"
            >
              Remove
            </button>
          </div>
        </div>
      </div>
    </li>
  );
}

function QuantityStepper({
  value,
  onChange,
  label,
}: {
  value: number;
  onChange: (qty: number) => void;
  label: string;
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className="inline-flex items-center border border-line"
    >
      <button
        type="button"
        onClick={() => onChange(value - 1)}
        aria-label="Decrease quantity"
        className="w-10 h-10 flex items-center justify-center text-charcoal-soft hover:text-clay disabled:opacity-40 transition-colors"
        disabled={value <= 1}
      >
        &minus;
      </button>
      <span
        aria-live="polite"
        className="w-10 h-10 flex items-center justify-center text-[13px] tabular-nums text-charcoal"
      >
        {value}
      </span>
      <button
        type="button"
        onClick={() => onChange(value + 1)}
        aria-label="Increase quantity"
        className="w-10 h-10 flex items-center justify-center text-charcoal-soft hover:text-clay transition-colors"
      >
        +
      </button>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Closing helper band                                                  */
/* ------------------------------------------------------------------ */

function ClosingBand() {
  return (
    <section className="border-t border-line-soft bg-paper py-14 md:py-20">
      <Container size="narrow" className="text-center">
        <Reveal>
          <p className="text-[10px] tracking-[0.32em] uppercase text-charcoal-soft">
            <span className="text-clay">·</span>
            <span className="mx-2 text-clay/40">/</span>
            Need help choosing?
          </p>
        </Reveal>
        <Reveal delay={0.06}>
          <p className="mt-6 font-display text-[20px] md:text-[24px] leading-[1.35] text-charcoal max-w-[50ch] mx-auto">
            Write to us on WhatsApp at{" "}
            <a
              href="https://wa.me/919819345550"
              className="text-clay underline-offset-4 hover:underline"
            >
              +91 98193 45550
            </a>
            , or read{" "}
            <Link
              href="/journal"
              className="text-clay underline-offset-4 hover:underline"
            >
              the journal
            </Link>{" "}
            on choosing a scent for a room.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
