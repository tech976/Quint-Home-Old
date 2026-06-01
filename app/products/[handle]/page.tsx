import { notFound } from "next/navigation";
import Container from "@/components/shared/container";
import Button from "@/components/shared/button";
import AddToCart from "@/components/product/add-to-cart";
import Gallery from "@/components/product/gallery";
import SmartHomeBadges from "@/components/product/smart-home-badges";
import HowToUse from "@/components/product/how-to-use";
import Related from "@/components/product/related";
import StoryBand from "@/components/product/story-band";
import InMotion from "@/components/product/in-motion";
import TheCatalog from "@/components/product/the-catalog";
import InRoom from "@/components/product/in-room";
import CareLongevity from "@/components/product/care-longevity";
import TheOtherModel, { getOtherHandle } from "@/components/product/the-other-model";
import Reveal from "@/components/motion/reveal";
import {
  BigSerifTitle,
  BrandSeal,
  GridDivider,
  SectionLabel,
} from "@/components/sensorial";
import { storefront } from "@/lib/shopify";
import { formatINR } from "@/lib/utils";
import type { Product } from "@/lib/shopify/types";

type PageProps = {
  params: Promise<{ handle: string }>;
};

export async function generateMetadata({ params }: PageProps) {
  const { handle } = await params;
  const product = await storefront.getProduct(handle);
  if (!product) return { title: "Not Found" };
  return {
    title: product.title,
    description: product.description,
  };
}

export default async function ProductPage({ params }: PageProps) {
  const { handle } = await params;
  const product = await storefront.getProduct(handle);
  if (!product) notFound();

  const isOil = product.category === "oil";
  const isHotelCredential = product.oilTier === "hotel-credential";

  // Related products: same category, different SKU
  const allProducts = await storefront.listProducts({
    category: product.category,
  });
  const related = allProducts.filter((p) => p.id !== product.id);

  const eyebrowText = isOil
    ? `Fragrance Oil · ${isHotelCredential ? "Hotel Credential" : "100ml"}`
    : `Diffuser · ${product.diffuserTier === "premium" ? "Premium" : "Entry"}`;

  return (
    <>
      {/* ============================================================ */}
      {/* HERO — image-heavy gallery (col-8) + meta sticky (col-4)      */}
      {/* ============================================================ */}
      <section className="pt-12 md:pt-20 pb-20 md:pb-28 bg-white">
        <Container size="wide">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-8">
              <Gallery
                images={product.images}
                credentialBadge={product.credentialBadge}
                productHandle={product.handle}
                productTitle={product.title}
                isOil={isOil}
                scentNotes={product.scentNotes}
              />
            </div>

            <Reveal className="lg:col-span-4 lg:pt-4">
              <MetaColumn product={product} eyebrowText={eyebrowText} />
            </Reveal>
          </div>
        </Container>
      </section>

      {/* ============================================================ */}
      {/* STORY BAND — editorial product narrative (diffusers only)     */}
      {/* ============================================================ */}
      {!isOil && <StoryBand handle={product.handle} />}

      {/* ============================================================ */}
      {/* IN MOTION — cinema video band (diffusers only)                */}
      {/* ============================================================ */}
      {!isOil && <InMotionForHandle handle={product.handle} />}

      {/* ============================================================ */}
      {/* THE CATALOG — magazine-mosaic of product details (diffusers)  */}
      {/* ============================================================ */}
      {!isOil && <TheCatalog handle={product.handle} />}

      {/* ============================================================ */}
      {/* HOTEL CREDENTIAL band — oils with credential lineage          */}
      {/* ============================================================ */}
      {isHotelCredential && (
        <HotelCredentialBand product={product} />
      )}

      {/* ============================================================ */}
      {/* HOW TO USE — diffusers only                                   */}
      {/* ============================================================ */}
      {!isOil && <HowToUse />}

      {/* ============================================================ */}
      {/* IN ROOM — 6-cell mosaic spread of lifestyle frames (diffusers) */}
      {/* ============================================================ */}
      {!isOil && <InRoom handle={product.handle} title={product.title} />}

      {/* ============================================================ */}
      {/* CARE & LONGEVITY (diffusers only)                             */}
      {/* ============================================================ */}
      {!isOil && <CareLongevity />}

      {/* ============================================================ */}
      {/* RELATED — for oils use the full grid; for diffusers we use    */}
      {/* the richer "The Other Model" comparison band instead.        */}
      {/* ============================================================ */}
      {isOil && related.length > 0 && (
        <Related
          products={related}
          title={"Other fragrances *to consider.*"}
        />
      )}
      {!isOil &&
        (() => {
          // Editorial pairing chooses which alternate model to feature.
          const otherHandle = getOtherHandle(product.handle);
          const other =
            (otherHandle && related.find((p) => p.handle === otherHandle)) ||
            related[0];
          return other ? <TheOtherModel current={product} other={other} /> : null;
        })()}

      {/* ============================================================ */}
      {/* CLOSING BAND                                                  */}
      {/* ============================================================ */}
      <ClosingBand />
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Meta column                                                         */
/* ------------------------------------------------------------------ */

/* ------------------------------------------------------------------ */
/* InMotion adapter — picks the right video pair per diffuser handle  */
/* ------------------------------------------------------------------ */

type VideoPair = {
  operation: { mp4: string; webm?: string; poster?: string; caption?: string };
  feature?: { mp4: string; webm?: string; poster?: string; label: string; body: string };
  title?: string;
};

const VIDEO_PAIRS: Record<string, VideoPair> = {
  "atelier-diffuser": {
    operation: {
      mp4: "/videos/atelier-operation.mp4",
      webm: "/videos/atelier-operation.webm",
      poster: "/images/atelier-poster.jpg",
      caption: "The Atelier · live",
    },
    feature: {
      mp4: "/videos/spill-proof.mp4",
      webm: "/videos/spill-proof.webm",
      label: "Spill-proof · feature",
      body: "Tipped, dropped, set on its side. The reservoir is engineered to hold the oil without spill — a quiet piece of structural intent.",
    },
    title: "Watch it *quietly work.*",
  },
  "studio-diffuser": {
    operation: {
      mp4: "/videos/studio-lifestyle.mp4",
      caption: "The Studio · in a room",
    },
    title: "On in the room, *unnoticed.*",
  },
  "linen-diffuser": {
    operation: {
      mp4: "/videos/linen-operation.mp4",
      poster: "/images/diffusers/linen/video-poster.jpg",
      caption: "The Linen · in operation",
    },
    feature: {
      mp4: "/videos/linen-spill-proof.mp4",
      label: "Spill-proof · feature",
      body: "Lay it flat, pour a glass of wine over it — the engineered reservoir keeps the oil inside. Designed to move between rooms.",
    },
    title: "Watch it *quietly work.*",
  },
  "vesper-diffuser": {
    operation: {
      mp4: "/videos/vesper-operation.mp4",
      poster: "/images/diffusers/vesper/video-poster.jpg",
      caption: "The Vesper · live",
    },
    title: "A clock, *and the room around it.*",
  },
  "voyage-diffuser": {
    operation: {
      mp4: "/videos/voyage-operation.mp4",
      poster: "/images/diffusers/voyage/video-poster.jpg",
      caption: "The Voyage · live",
    },
    feature: {
      mp4: "/videos/voyage-spill-proof.mp4",
      label: "Spill-proof · feature",
      body: "Cordless, carried, knocked over in a hotel suite. Aerospace-grade aluminium body, engineered reservoir — both meant to travel.",
    },
    title: "Anywhere it goes, *it works.*",
  },
};

function InMotionForHandle({ handle }: { handle: string }) {
  const pair = VIDEO_PAIRS[handle];
  if (!pair) return null;
  return (
    <InMotion
      operation={pair.operation}
      feature={pair.feature}
      title={pair.title}
    />
  );
}

function MetaColumn({
  product,
  eyebrowText,
}: {
  product: Product;
  eyebrowText: string;
}) {
  const isOil = product.category === "oil";

  return (
    <div className="lg:sticky lg:top-24">
      <p className="eyebrow">{eyebrowText}</p>
      <h1 className="font-display mt-5 display-lg text-charcoal">
        {product.title}
      </h1>
      <p className="mt-4 text-[13px] tracking-[0.04em] text-charcoal-soft uppercase">
        {product.subtitle}
      </p>

      <p className="font-display mt-7 text-[22px] text-charcoal">
        {formatINR(product.price.amount)}
      </p>

      <p className="mt-7 text-[14px] md:text-[15px] leading-[1.85] text-charcoal-soft max-w-[52ch]">
        {product.description}
      </p>

      <AddToCart product={product} />

      {isOil && product.scentNotes && <ScentProfile product={product} />}

      {!isOil && product.coverage && <DiffuserSpecs product={product} />}

      {!isOil && product.smartHome && product.smartHome.length > 0 && (
        <SmartHomeBadges platforms={product.smartHome} />
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Scent profile — oils                                                */
/* ------------------------------------------------------------------ */

function ScentProfile({ product }: { product: Product }) {
  const notes = product.scentNotes;
  if (!notes) return null;

  return (
    <section className="mt-12 border-t border-line pt-10">
      <SectionLabel number="01" label="The scent profile" />

      <dl className="mt-7 space-y-7">
        <NoteRow tier="Top" notes={notes.top} />
        <NoteRow tier="Heart" notes={notes.heart} />
        <NoteRow tier="Base" notes={notes.base} />
      </dl>

      <div className="mt-10 pt-6 border-t border-line-soft">
        <span className="eyebrow">How it builds</span>
        <p className="mt-4 text-[13px] md:text-[14px] leading-[1.85] text-charcoal-soft max-w-[52ch]">
          {composeArc(product)}
        </p>
      </div>
    </section>
  );
}

function NoteRow({ tier, notes }: { tier: string; notes: string[] }) {
  return (
    <div className="grid grid-cols-[88px_1fr] gap-5 items-start">
      <dt>
        <span className="eyebrow">{tier}</span>
      </dt>
      <dd className="flex flex-wrap gap-2">
        {notes.map((note) => (
          <span
            key={note}
            className="inline-flex items-center rounded-full border border-mist-soft/70 text-charcoal px-3 py-1.5 text-[12px] font-sans"
          >
            {note}
          </span>
        ))}
      </dd>
    </div>
  );
}

function composeArc(product: Product): string {
  // Curated arc copy per handle — Aesop-calm, three lines of scent-evolution.
  const arcs: Record<string, string> = {
    "first-light":
      "The opening reads bright — bergamot and pink grapefruit. Within an hour, neroli softens the room. By evening, only a quiet cedar and a soft musk remain.",
    "temple-dusk":
      "Smoke leads. Frankincense and a touch of black pepper enter first. Sandalwood settles in over the middle hours. The base is vetiver and amber, unhurried.",
    "monsoon-earth":
      "It begins wet and green — leaves, geosmin. Vetiver and patchouli root the middle. The base is mineral earth and oakmoss, lasting into the night.",
    petrichor:
      "First note: dust and the first rain. The middle turns green with iris and leaf. The base is wet stone and soft wood, the room remembering.",
    "the-drawing-room":
      "Tobacco flower and black tea open the composition. Leather and tonka deepen the centre. Amber and sandalwood hold the room past midnight.",
    "the-nordic-suite":
      "Cold air and pine open it. Birch and white tea fill the middle hours. The base is white musk and hinoki — clean, almost glacial, steady.",
    "cote-dazur":
      "Lemon zest and sea salt open. Orange blossom and fig leaf take the middle. Warm linen and driftwood persist, the way light lingers on a southern coast.",
    "grand-lobby-hilton":
      "Bergamot and mandarin lead — the lobby on arrival. Jasmine and magnolia fill the middle. Sandalwood and white amber settle, composed and welcoming.",
    "the-carlton-room":
      "Saffron and cardamom open with quiet warmth. Damask rose and cypriol take the centre. Oud wood and tonka hold the architecture in place.",
  };
  return (
    arcs[product.handle] ??
    "The composition opens lightly, deepens through the middle hours, and settles into a quiet base by evening."
  );
}

/* ------------------------------------------------------------------ */
/* Diffuser specs                                                      */
/* ------------------------------------------------------------------ */

function DiffuserSpecs({ product }: { product: Product }) {
  const specs: Array<{ label: string; value: string }> = [
    { label: "Coverage", value: product.coverage ?? "" },
    { label: "Technology", value: "Cold-air nebulization · waterless" },
    { label: "Operation", value: "Silent · scheduled via app" },
    { label: "Lifespan", value: "2+ years · oil refill every 60–120 days" },
    { label: "Safety", value: "No flame, no heat, no water" },
  ];

  return (
    <section className="mt-12 border-t border-line pt-10">
      <SectionLabel number="01" label="Specification" />

      <dl className="mt-7 divide-y divide-line-soft">
        {specs.map((spec, i) => (
          <div
            key={spec.label}
            className="grid grid-cols-[44px_140px_1fr] gap-4 md:gap-6 items-baseline py-5"
          >
            <dt className="font-display text-clay text-[18px] leading-none tabular-nums">
              0{i + 1}
            </dt>
            <span className="eyebrow">{spec.label}</span>
            <dd className="text-[13px] md:text-[14px] leading-[1.6] text-charcoal">
              {spec.value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Hotel credential band                                               */
/* ------------------------------------------------------------------ */

function HotelCredentialBand({ product }: { product: Product }) {
  // House the lineage copy keyed by handle.
  const lineage: Record<string, { source: string; copy: string }> = {
    "grand-lobby-hilton": {
      source: "Hilton Hotels & Resorts",
      copy: "Recreated for the home from the signature scent of the Hilton lobby. A composition that draws on warm woods, polished citrus, and the quiet certainty of a great lobby.",
    },
    "the-carlton-room": {
      source: "Ritz-Carlton",
      copy: "Drawn from the architectural fragrance of the Carlton suites. Oud-adjacent woods over saffron and damask rose — warm, deliberate, and at home in a considered room.",
    },
  };
  const entry = lineage[product.handle] ?? {
    source: "Hotel",
    copy: "A hotel-credential composition recreated for the home.",
  };

  return (
    <section className="relative bg-stardust">
      <GridDivider bg="stardust" height="thin" />
      <Container size="wide">
        <div className="py-20 md:py-28 grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-16 items-center">
          <Reveal direction="up" className="lg:col-span-5">
            <BrandSeal
              src={1}
              alt="Wax-seal credential mark"
              caption="Credential mark"
            />
          </Reveal>

          <Reveal direction="up" delay={0.08} className="lg:col-span-7">
            <SectionLabel number="04" label="Credential lineage" />
            <BigSerifTitle as="h2" size="lg" className="mt-7 max-w-2xl">
              {`A scent *with a room behind it.*`}
            </BigSerifTitle>
            <p className="mt-7 text-[14px] md:text-[15px] leading-[1.9] text-charcoal-soft max-w-[58ch]">
              {entry.copy}
            </p>
            <p className="mt-10 text-[11px] tracking-[0.18em] uppercase text-charcoal-soft/80 max-w-[58ch]">
              Inspired by — not affiliated with — {entry.source}.
            </p>
          </Reveal>
        </div>
      </Container>
      <GridDivider bg="stardust" height="thin" />
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Closing band                                                        */
/* ------------------------------------------------------------------ */

function ClosingBand() {
  return (
    <section className="relative bg-void text-ivory">
      <div className="section-padding">
        <Container size="narrow" className="text-center">
          <Reveal>
            <p className="text-[10px] tracking-[0.32em] uppercase text-ivory/60">
              <span className="text-clay">·</span>
              <span className="mx-2 text-clay/40">/</span>
              The room
            </p>
          </Reveal>
          <Reveal delay={0.06}>
            <h2 className="font-display mt-8 display-xl text-ivory">
              Make this <span className="italic font-light text-clay">room yours.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.14}>
            <div className="mt-12">
              <Button
                href="/shop"
                variant="ghost"
                className="!border-ivory/40 !text-ivory hover:!bg-ivory hover:!text-charcoal"
              >
                Browse the range →
              </Button>
            </div>
          </Reveal>
        </Container>
      </div>
    </section>
  );
}
