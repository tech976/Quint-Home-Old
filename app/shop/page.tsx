import Link from "next/link";
import Image from "next/image";
import Container from "@/components/shared/container";
import Reveal from "@/components/motion/reveal";
import Button from "@/components/shared/button";
import {
  BigSerifTitle,
  FullBleedImage,
  HoverImageSwap,
  ImageStripScroll,
  ScentMoodTile,
  SectionLabel,
} from "@/components/sensorial";
import { storefront } from "@/lib/shopify";
import { formatINR, cn } from "@/lib/utils";
import type { Product, ProductCategory, OilTier } from "@/lib/shopify";

export const metadata = {
  title: "Shop",
  description:
    "Browse the Quint Home collection: five waterless diffusers, nine signature fragrance oils, and two hotel-credential scents.",
};

type SearchParams = Promise<{ category?: string; tier?: string }>;

type Filter = "all" | "diffuser" | "oil-standard" | "oil-hotel";

/* ------------------------------------------------------------------ */
/* Card image-pair mapping (diffusers)                                 */
/* ------------------------------------------------------------------ */

type CardImage = { src: string; alt: string; fit?: "cover" | "contain" };
type CardPair = { primary: CardImage; secondary: CardImage };

const DIFFUSER_CARDS: Record<string, CardPair> = {
  "studio-diffuser": {
    primary: {
      src: "/images/diffusers/studio/front.jpg",
      alt: "Studio diffuser — front product view",
    },
    secondary: {
      src: "/brand/mockups/09.jpg",
      alt: "Studio diffuser on a bedside in a sage-panelled bedroom",
    },
  },
  "linen-diffuser": {
    primary: {
      src: "/images/diffusers/linen/lifestyle-tea.jpg",
      alt: "Linen diffuser on a tea table, warm amber base glow",
    },
    secondary: {
      src: "/images/diffusers/linen/in-room.jpg",
      alt: "Linen diffuser in a sunlit room beside peonies",
    },
  },
  "vesper-diffuser": {
    primary: {
      src: "/images/diffusers/vesper/left-angle.png",
      alt: "Vesper bedside cube — three-quarter angle",
      fit: "contain",
    },
    secondary: {
      src: "/images/diffusers/vesper/right-angle.png",
      alt: "Vesper bedside cube — right three-quarter angle",
      fit: "contain",
    },
  },
  "atelier-diffuser": {
    primary: {
      src: "/images/diffusers/atelier/light-on.jpg",
      alt: "Atelier diffuser illuminated, champagne base glow",
    },
    secondary: {
      src: "/brand/mockups/07.jpg",
      alt: "Atelier diffuser in an editorial interior moment",
    },
  },
  "voyage-diffuser": {
    primary: {
      src: "/images/diffusers/voyage/hero-4.jpg",
      alt: "Voyage diffuser — hands placing an oil bottle",
    },
    secondary: {
      src: "/images/diffusers/voyage/gold-machine.jpg",
      alt: "Voyage diffuser in gold finish with packaging",
    },
  },
};

/* ------------------------------------------------------------------ */
/* Grid layout — span patterns per filter                              */
/* ------------------------------------------------------------------ */

type Span = 4 | 5 | 6 | 7;

const SPAN_CLASS: Record<Span, string> = {
  4: "lg:col-span-4",
  5: "lg:col-span-5",
  6: "lg:col-span-6",
  7: "lg:col-span-7",
};

// Patterns sum to 12 per row. The first slot of a wide pair is the "featured"
// card and gets the larger image-aspect treatment + priority loading.
const LAYOUTS: Record<Filter, Span[]> = {
  // 14 cards across 6 rows: 7+5 / 4+4+4 / 6+6 / 4+4+4 / 7+5 / 4+4+4 (uses 14)
  all: [7, 5, 4, 4, 4, 6, 6, 4, 4, 4, 7, 5, 4, 4],
  // 5 cards: 7+5 / 4+4+4
  diffuser: [7, 5, 4, 4, 4],
  // 7 cards (standard oils): 6+6 / 4+4+4 / 6+6 — but we only have 7 cards. Use: 6+6 / 4+4+4 / 7+5 — also 8 slots. Adjust to 7:
  // 6+6 / 4+4+4 / 6 (single wide). Actually a single 6-col card alone looks lonely; use 7+5 / 4+4+4 / spilling the 7th into 12 (full wide). Better: 7+5 / 4+4+4 / 6+6 = 8 slots. We have 7 standard oils.
  // Solution: 7+5 / 4+4+4 / 4+4+4 (9 slots) — too many. Use: 6+6 / 4+4+4 / 6+6 = 7 slots exactly.
  "oil-standard": [6, 6, 4, 4, 4, 6, 6],
  // 2 hotel-credential cards: a single big 7+5 row.
  "oil-hotel": [7, 5],
};

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default async function ShopPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const sp = await searchParams;
  const category = sp.category as ProductCategory | undefined;
  const oilTier = sp.tier as OilTier | undefined;

  // Resolve active filter from query
  let active: Filter = "all";
  if (category === "diffuser") active = "diffuser";
  else if (category === "oil" && oilTier === "hotel-credential")
    active = "oil-hotel";
  else if (category === "oil") active = "oil-standard";

  // Pull the whole catalogue once for counts.
  const all = await storefront.listProducts();
  const counts = {
    all: all.length,
    diffuser: all.filter((p) => p.category === "diffuser").length,
    oil: all.filter((p) => p.category === "oil").length,
    oilHotel: all.filter((p) => p.oilTier === "hotel-credential").length,
  };

  // Filter and order the displayed set for editorial impact.
  const products = orderForGrid(filterProducts(all, active), active);

  // Featured-moment image config per filter
  const featuredMoment = getFeaturedMoment(active);

  return (
    <>
      {/* 1. Editorial opener -------------------------------------------- */}
      <section className="pt-20 md:pt-32 pb-12 md:pb-16 bg-white">
        <Container size="wide">
          <Reveal>
            <SectionLabel number="01" label="All products" />
          </Reveal>
          <Reveal delay={0.06}>
            <BigSerifTitle as="h1" size="xl" className="mt-8 max-w-4xl">
              {"A small range. *Each one, considered.*"}
            </BigSerifTitle>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-8 text-[13px] tracking-[0.18em] uppercase text-charcoal-soft">
              Five diffusers · nine fragrance oils · two hotel credentials.
            </p>
          </Reveal>
        </Container>
        <div className="mt-12 md:mt-16">
          <Container size="wide">
            <div className="h-px bg-line-soft" />
          </Container>
        </div>
      </section>

      {/* 2. Pill-chip filter bar ---------------------------------------- */}
      <section className="bg-white">
        <Container size="wide">
          <div className="py-2 md:py-3 -mx-6 md:mx-0 px-6 md:px-0 overflow-x-auto no-scrollbar">
            <div className="flex gap-2 min-w-max">
              <FilterChip
                href="/shop"
                label="All"
                count={counts.all}
                active={active === "all"}
              />
              <FilterChip
                href="/shop?category=diffuser"
                label="Diffusers"
                count={counts.diffuser}
                active={active === "diffuser"}
              />
              <FilterChip
                href="/shop?category=oil"
                label="Fragrance Oils"
                count={counts.oil}
                active={active === "oil-standard"}
              />
              <FilterChip
                href="/shop?category=oil&tier=hotel-credential"
                label="Hotel Credential"
                count={counts.oilHotel}
                active={active === "oil-hotel"}
              />
            </div>
          </div>
        </Container>
      </section>

      {/* 3. Hero featured moment ---------------------------------------- */}
      {featuredMoment ? (
        <section className="mt-10 md:mt-14">
          <Container size="wide">
            <Link href={featuredMoment.href} className="block group">
              <FullBleedImage
                src={featuredMoment.src}
                alt={featuredMoment.alt}
                aspect="wide"
                dim="soft"
                overlayAlign="bottom-left"
                eyebrow={featuredMoment.eyebrow}
                headline={featuredMoment.headline}
                caption={featuredMoment.caption}
                imageFocus={featuredMoment.imageFocus}
                contained
              />
            </Link>
          </Container>
        </section>
      ) : null}

      {/* 4. Asymmetric product gallery ---------------------------------- */}
      <section
        className={cn(
          "pb-24 md:pb-32 bg-white",
          featuredMoment ? "pt-12 md:pt-20" : "pt-10 md:pt-14",
        )}
      >
        <Container size="wide">
          <EditorialGrid products={products} filter={active} />
        </Container>
      </section>

      {/* 5. Browse strip — lifestyle inspiration ------------------------ */}
      <section className="border-t border-line-soft bg-paper py-16 md:py-24">
        <Container size="wide">
          <div className="mb-10 md:mb-14 flex items-end justify-between gap-6">
            <div>
              <SectionLabel number="02" label="In rooms" />
              <BigSerifTitle as="h2" size="lg" className="mt-5 max-w-2xl">
                {"The range, *lived in.*"}
              </BigSerifTitle>
            </div>
            <p className="hidden md:block max-w-[36ch] text-[13px] text-charcoal-soft leading-[1.65]">
              Six rooms — how the Quint Home range settles into a real interior.
            </p>
          </div>
        </Container>
        <Container size="wide">
          <ImageStripScroll
            aspect="tall"
            cellWidthLg={380}
            cells={[
              {
                src: "/brand/mockups/07.jpg",
                alt: "The Atelier diffuser in a drawing room with warm evening light",
                caption: "The Atelier · drawing room",
                href: "/products/atelier-diffuser",
              },
              {
                src: "/images/lifestyle/scene-bedside-sleep.jpg",
                alt: "The Vesper on a bedside, late evening",
                caption: "The Vesper · bedside",
                href: "/products/vesper-diffuser",
              },
              {
                src: "/brand/mockups/09.jpg",
                alt: "The Studio plug-in diffuser in a sage-panelled bedroom",
                caption: "The Studio · sage bedroom",
                href: "/products/studio-diffuser",
              },
              {
                src: "/images/lifestyle/scene-fireplace.jpg",
                alt: "Living room with fireplace, evening warmth",
                caption: "The Linen · fireplace",
                href: "/products/linen-diffuser",
              },
              {
                src: "/brand/mockups/01.jpeg",
                alt: "Wax-seal credential close-up on a hotel envelope",
                caption: "Hotel Credential · close-up",
                href: "/shop?category=oil&tier=hotel-credential",
              },
              {
                src: "/images/lifestyle/scene-marble-vase.jpg",
                alt: "Marble console with a single vase, the Voyage nearby",
                caption: "The Voyage · console",
                href: "/products/voyage-diffuser",
              },
            ]}
          />
        </Container>

        {/* CTA — where to start */}
        <Container size="narrow" className="mt-20 md:mt-24 text-center">
          <Reveal>
            <p className="text-[10px] tracking-[0.32em] uppercase text-charcoal-soft">
              Where to start
            </p>
          </Reveal>
          <Reveal delay={0.06}>
            <BigSerifTitle as="h3" size="lg" className="mt-6">
              {"Begin with the *Atelier* and *First Light.* Build from there."}
            </BigSerifTitle>
          </Reveal>
          <Reveal delay={0.12}>
            <div className="mt-10">
              <Button href="/products/atelier-diffuser" variant="ghost" arrow>
                Start with the Atelier
              </Button>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Helpers — filter, order, featured moment                            */
/* ------------------------------------------------------------------ */

function filterProducts(all: Product[], active: Filter): Product[] {
  return all.filter((p) => {
    if (active === "all") return true;
    if (active === "diffuser") return p.category === "diffuser";
    if (active === "oil-standard")
      return p.category === "oil" && p.oilTier !== "hotel-credential";
    return p.oilTier === "hotel-credential";
  });
}

/**
 * Order products so the asymmetric grid lands well — flagship and visually
 * strong shots take the wide slots; smaller cards fill the equal-width rows.
 */
function orderForGrid(products: Product[], active: Filter): Product[] {
  if (active === "diffuser") {
    // Flagship first.
    const order = [
      "atelier-diffuser",
      "voyage-diffuser",
      "linen-diffuser",
      "vesper-diffuser",
      "studio-diffuser",
    ];
    return reorder(products, order);
  }

  if (active === "oil-hotel") {
    return reorder(products, ["grand-lobby-hilton", "the-carlton-room"]);
  }

  if (active === "oil-standard") {
    return reorder(products, [
      "first-light",
      "petrichor",
      "temple-dusk",
      "the-drawing-room",
      "monsoon-earth",
      "cote-dazur",
      "the-nordic-suite",
    ]);
  }

  // ALL — pattern is 7+5 / 4+4+4 / 6+6 / 4+4+4 / 7+5 / 4+4+4.
  // Place the strongest photography in the wide (7) slots; mix diffusers and
  // oils so the page reads as one assortment rather than two sections.
  return reorder(products, [
    "atelier-diffuser",       // slot 0 (7)  — flagship
    "first-light",            // slot 1 (5)
    "petrichor",              // slot 2 (4)
    "the-drawing-room",       // slot 3 (4)
    "temple-dusk",            // slot 4 (4)
    "voyage-diffuser",        // slot 5 (6)
    "linen-diffuser",         // slot 6 (6)
    "monsoon-earth",          // slot 7 (4)
    "cote-dazur",             // slot 8 (4)
    "the-nordic-suite",       // slot 9 (4)
    "grand-lobby-hilton",     // slot 10 (7) — hotel-credential wide
    "the-carlton-room",       // slot 11 (5) — hotel-credential
    "vesper-diffuser",        // slot 12 (4)
    "studio-diffuser",        // slot 13 (4)
  ]);
}

function reorder(products: Product[], order: string[]): Product[] {
  const byHandle = new Map(products.map((p) => [p.handle, p]));
  const ordered: Product[] = [];
  for (const handle of order) {
    const p = byHandle.get(handle);
    if (p) {
      ordered.push(p);
      byHandle.delete(handle);
    }
  }
  // Append any leftovers (defensive — if data changes).
  for (const p of byHandle.values()) ordered.push(p);
  return ordered;
}

type FeaturedMoment = {
  src: string;
  alt: string;
  eyebrow: string;
  headline: string;
  caption: string;
  href: string;
  imageFocus?: string;
};

function getFeaturedMoment(filter: Filter): FeaturedMoment | null {
  if (filter === "all" || filter === "diffuser") {
    return {
      src: "/images/diffusers/atelier/light-on.jpg",
      alt: "Atelier diffuser illuminated — the flagship tower",
      eyebrow: "Featured · The Atelier",
      headline: "A device, *not an appliance.*",
      caption: "The flagship tower →",
      href: "/products/atelier-diffuser",
      imageFocus: "center 35%",
    };
  }
  if (filter === "oil-standard") {
    return {
      src: "/brand/mockups/01.jpeg",
      alt: "Wax-seal credential close-up — the hotel-credential signature",
      eyebrow: "Featured · Hotel Credential",
      headline: "Two scents *borrowed* from great lobbies.",
      caption: "Discover the credentials →",
      href: "/shop?category=oil&tier=hotel-credential",
    };
  }
  // hotel-credential filter — no hero moment, the products carry it.
  return null;
}

/* ------------------------------------------------------------------ */
/* Filter chip                                                         */
/* ------------------------------------------------------------------ */

function FilterChip({
  href,
  label,
  count,
  active,
}: {
  href: string;
  label: string;
  count: number;
  active: boolean;
}) {
  const base =
    "inline-flex items-center gap-2 rounded-full px-4 py-2 text-[11px] tracking-[0.16em] uppercase whitespace-nowrap transition-colors duration-200";
  const variant = active
    ? "bg-charcoal text-ivory border border-charcoal"
    : "border border-line text-charcoal hover:border-charcoal";
  return (
    <Link href={href} className={cn(base, variant)}>
      <span>{label}</span>
      <span className={active ? "text-ivory/60" : "text-charcoal-soft/70"}>
        ({count})
      </span>
    </Link>
  );
}

/* ------------------------------------------------------------------ */
/* Editorial grid — asymmetric, declared via LAYOUTS                  */
/* ------------------------------------------------------------------ */

function EditorialGrid({
  products,
  filter,
}: {
  products: Product[];
  filter: Filter;
}) {
  if (products.length === 0) {
    return (
      <div className="py-24 text-center">
        <p className="font-display text-[20px] text-charcoal-soft">
          Nothing in this slice yet.
        </p>
        <p className="mt-3 text-[13px] text-charcoal-soft">
          Try another filter, or browse{" "}
          <Link
            href="/shop"
            className="text-clay underline-offset-4 hover:underline"
          >
            the full range
          </Link>
          .
        </p>
      </div>
    );
  }

  const layout = LAYOUTS[filter];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-x-5 md:gap-x-6 gap-y-14 md:gap-y-20">
      {products.map((p, i) => {
        const span = layout[i % layout.length] ?? 4;
        const isFeatured = span >= 6;
        const isFirst = i === 0;
        return (
          <Reveal
            key={p.id}
            delay={(i % 3) * 0.06}
            className={SPAN_CLASS[span]}
          >
            <ShopCard product={p} featured={isFeatured} priority={isFirst} />
          </Reveal>
        );
      })}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Shop card — diffuser (HoverImageSwap) or oil (ScentMoodTile)        */
/* ------------------------------------------------------------------ */

function ShopCard({
  product,
  featured,
  priority,
}: {
  product: Product;
  featured: boolean;
  priority: boolean;
}) {
  const isOil = product.category === "oil";

  const eyebrow = isOil
    ? product.oilTier === "hotel-credential"
      ? "Fragrance Oil · Hotel Credential"
      : "Fragrance Oil · 100ml"
    : product.diffuserTier === "premium"
      ? deriveDiffuserEyebrow(product)
      : "Diffuser · Compact";

  const titleSize = featured
    ? "text-[26px] md:text-[32px]"
    : "text-[20px] md:text-[22px]";

  return (
    <article className="group">
      {isOil ? (
        <OilCard product={product} />
      ) : (
        <DiffuserCard product={product} priority={priority} />
      )}

      <div className="mt-5 md:mt-6">
        <p className="eyebrow">{eyebrow}</p>
        <div className="mt-3 flex items-baseline justify-between gap-4">
          <h3
            className={cn(
              "font-display font-light leading-[1.15] tracking-[-0.012em] text-charcoal transition-transform duration-500 group-hover:-translate-y-0.5",
              titleSize,
            )}
          >
            <Link
              href={`/products/${product.handle}`}
              className="hover:text-clay transition-colors duration-300"
            >
              {product.title}
            </Link>
          </h3>
          <span className="font-display font-light text-[16px] md:text-[18px] text-charcoal-soft shrink-0 tabular-nums">
            {formatINR(product.price.amount)}
          </span>
        </div>
      </div>
    </article>
  );
}

function deriveDiffuserEyebrow(p: Product): string {
  if (p.handle === "atelier-diffuser") return "Premium · Tower";
  if (p.handle === "voyage-diffuser") return "Premium · Portable";
  if (p.handle === "linen-diffuser") return "Premium · Cordless";
  if (p.handle === "vesper-diffuser") return "Premium · Bedside";
  return "Diffuser";
}

/* ------------------------------------------------------------------ */
/* Diffuser card — HoverImageSwap (client) wrapped in PDP link         */
/* ------------------------------------------------------------------ */

function DiffuserCard({
  product,
  priority,
}: {
  product: Product;
  priority: boolean;
}) {
  const pair = DIFFUSER_CARDS[product.handle];
  if (!pair) {
    // Defensive fallback: use the first product image.
    const img = product.images[0];
    return (
      <Link
        href={`/products/${product.handle}`}
        className="block relative aspect-[4/5] overflow-hidden bg-paper border border-line-soft"
      >
        {img ? (
          <Image
            src={img.url}
            alt={img.alt}
            fill
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="object-cover transition-transform duration-[800ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]"
            priority={priority}
          />
        ) : null}
      </Link>
    );
  }

  return (
    <div className="relative">
      <HoverImageSwap
        primary={pair.primary}
        secondary={pair.secondary}
        aspect="tall"
        href={`/products/${product.handle}`}
        className="block"
      />
      {/* Hover view-cue */}
      <span
        aria-hidden
        className="pointer-events-none absolute bottom-4 right-4 z-10 text-[10px] tracking-[0.32em] uppercase text-ivory mix-blend-difference opacity-0 group-hover:opacity-100 transition-opacity duration-500"
      >
        View →
      </span>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Oil card — ScentMoodTile + CSS-only hover overlay revealing notes   */
/* ------------------------------------------------------------------ */

function OilCard({ product }: { product: Product }) {
  const notes = product.scentNotes;
  const isHotel = product.oilTier === "hotel-credential";

  return (
    <Link
      href={`/products/${product.handle}`}
      className="relative block aspect-[3/4] overflow-hidden bg-paper"
    >
      <ScentMoodTile
        handle={product.handle}
        title={product.title}
        className="!aspect-auto h-full"
      />

      {/* Hotel-credential top-left pill */}
      {isHotel ? (
        <span className="absolute top-4 left-4 z-10 eyebrow-pill bg-ivory/95 text-clay border-clay/40">
          Hotel Credential
        </span>
      ) : null}

      {/* Hover overlay — scent notes reveal */}
      <div className="pointer-events-none absolute inset-0 z-[5] flex flex-col justify-end p-6 bg-charcoal/0 group-hover:bg-charcoal/65 transition-colors duration-500">
        <div className="opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 delay-75 ease-out">
          <p className="text-[10px] tracking-[0.32em] uppercase text-ivory/70">
            Notes
          </p>
          {notes ? (
            <dl className="mt-3 space-y-1.5 text-ivory">
              <NoteRow label="Top" values={notes.top} />
              <NoteRow label="Heart" values={notes.heart} />
              <NoteRow label="Base" values={notes.base} />
            </dl>
          ) : (
            <p className="mt-3 font-display text-[16px] text-ivory">
              {product.subtitle}
            </p>
          )}
          <p className="mt-5 text-[10px] tracking-[0.32em] uppercase text-ivory/80">
            View →
          </p>
        </div>
      </div>
    </Link>
  );
}

function NoteRow({ label, values }: { label: string; values: string[] }) {
  return (
    <div className="flex items-baseline gap-3">
      <dt className="w-10 text-[10px] tracking-[0.28em] uppercase text-ivory/55 shrink-0">
        {label}
      </dt>
      <dd className="font-display text-[14px] md:text-[15px] leading-[1.35] text-ivory">
        {values.join(" · ")}
      </dd>
    </div>
  );
}
