import Container from "@/components/shared/container";
import Reveal from "@/components/motion/reveal";
import {
  BigSerifTitle,
  ImageMosaic,
  SectionLabel,
  type MosaicCell,
} from "@/components/sensorial";

type CatalogConfig = {
  /** Headline; supports `*italic clay emphasis*`. */
  headline: string;
  intro?: string;
  cells: MosaicCell[];
};

/**
 * Per-handle catalog spread. Each entry is a 6–9 cell editorial mosaic of
 * macro product photography — buttons, mist outlet, body, port, etc. The
 * grid spans a 12-col / auto-rows-[80px] field; spans are tuned per cell
 * to read as a magazine spread, not a uniform grid.
 *
 * Pulled from the per-product image libraries:
 *   • Atelier — /images/diffusers/atelier(/-extra) — 18 + 10 shots
 *   • Studio  — /images/diffusers/studio — 7 shots + 2 lifestyle frames
 *   • Linen   — /images/diffusers/linen — limited stills (used video frames)
 *   • Vesper  — /images/diffusers/vesper — 8 render variants
 *   • Voyage  — /images/diffusers/voyage — 13 colourway + macro shots
 */
const CATALOG: Record<string, CatalogConfig> = {
  "atelier-diffuser": {
    headline: "In *detail.*",
    intro:
      "The Atelier, photographed at the scale of the room and of the hand. Nothing retouched — the surfaces read the way they sit on the shelf.",
    cells: [
      {
        src: "/images/diffusers/atelier/light-on.jpg",
        alt: "Atelier — base aglow, the warm champagne light on",
        cols: 8,
        rows: 6,
        caption: "Plate 03.01 · Lit",
        captionPlacement: "overlay",
      },
      {
        src: "/images/diffusers/atelier/detail-bottles.jpg",
        alt: "Atelier — two amber oil chambers seen through the body",
        cols: 4,
        rows: 6,
        caption: "Plate 03.02 · Chambers",
        captionPlacement: "overlay",
      },
      {
        src: "/images/diffusers/atelier/buttons.jpg",
        alt: "Atelier — capacitive button construction macro",
        cols: 4,
        rows: 4,
        caption: "Buttons",
      },
      {
        src: "/images/diffusers/atelier/mist-outlet.jpg",
        alt: "Atelier — mist outlet emitting cold-air diffusion",
        cols: 4,
        rows: 4,
        caption: "Mist outlet",
      },
      {
        src: "/images/diffusers/atelier/body-side-fabric.jpg",
        alt: "Atelier — fabric-textured body side",
        cols: 4,
        rows: 4,
        caption: "Body · fabric",
      },
      {
        src: "/images/diffusers/atelier/top.jpg",
        alt: "Atelier — top view",
        cols: 4,
        rows: 4,
        caption: "Top",
      },
      {
        src: "/images/diffusers/atelier/power-port.jpg",
        alt: "Atelier — power port detail",
        cols: 4,
        rows: 4,
        caption: "Power port",
      },
      {
        src: "/images/diffusers/atelier/detail-macro.jpg",
        alt: "Atelier — macro material study",
        cols: 4,
        rows: 4,
        caption: "Material study",
      },
    ],
  },

  "studio-diffuser": {
    headline: "In *detail.*",
    intro:
      "The Studio is a small object — a single moulded body, a switch, an outlet. The catalogue is the surface, the seam, the silhouette.",
    cells: [
      {
        src: "/images/diffusers/studio/front.jpg",
        alt: "Studio diffuser — front view",
        cols: 7,
        rows: 6,
        caption: "Plate 03.01 · Front",
        captionPlacement: "overlay",
      },
      {
        src: "/images/diffusers/studio/side.jpg",
        alt: "Studio diffuser — side view",
        cols: 5,
        rows: 6,
        caption: "Side",
      },
      {
        src: "/images/diffusers/studio/front-switch.jpg",
        alt: "Studio — front-switch detail",
        cols: 4,
        rows: 4,
        caption: "Switch",
      },
      {
        src: "/images/diffusers/studio/side-switch.jpg",
        alt: "Studio — side switch detail",
        cols: 4,
        rows: 4,
        caption: "Switch · side",
      },
      {
        src: "/images/diffusers/studio/scene-1.jpg",
        alt: "Studio plugged into a warm interior wall",
        cols: 4,
        rows: 4,
        caption: "Outlet · in place",
      },
      {
        src: "/images/diffusers/studio/scene-2.jpg",
        alt: "Studio beside orchids",
        cols: 6,
        rows: 4,
        caption: "Beside · orchids",
      },
      {
        src: "/images/diffusers/studio/scene-3.jpg",
        alt: "Studio in a living room with fireplace",
        cols: 6,
        rows: 4,
        caption: "Living · fireplace",
      },
    ],
  },

  "linen-diffuser": {
    headline: "In *detail.*",
    intro:
      "The Linen is a soft object — fabric over glass over a quiet mechanism. Photographed in the light it lives in.",
    cells: [
      {
        src: "/images/diffusers/linen/lifestyle-laid.jpg",
        alt: "The Linen on a lace tablecloth in soft afternoon light",
        cols: 7,
        rows: 6,
        caption: "Plate 03.01 · Laid",
        captionPlacement: "overlay",
      },
      {
        src: "/images/diffusers/linen/detail.jpg",
        alt: "The Linen — fabric-sleeve detail",
        cols: 5,
        rows: 6,
        caption: "Fabric · detail",
      },
      {
        src: "/images/diffusers/linen/oil-bottle.jpg",
        alt: "The Linen oil bottle being lifted out from the top",
        cols: 6,
        rows: 4,
        caption: "Bottle · top-load",
      },
      {
        src: "/images/diffusers/linen/operation.jpg",
        alt: "The Linen in operation",
        cols: 6,
        rows: 4,
        caption: "In operation",
      },
      {
        src: "/images/diffusers/linen/spill-proof.jpg",
        alt: "The Linen — spill-proof reservoir test",
        cols: 6,
        rows: 4,
        caption: "Spill-proof",
      },
      {
        src: "/images/diffusers/linen/lifestyle-tea.jpg",
        alt: "The Linen on a tea table, amber base aglow",
        cols: 6,
        rows: 4,
        caption: "Tea-table · evening",
      },
    ],
  },

  "vesper-diffuser": {
    headline: "In *detail.*",
    intro:
      "The Vesper, in every angle that matters for the bedside — light on, light off, the glass face, the cutout.",
    cells: [
      {
        src: "/images/diffusers/vesper/front.png",
        alt: "Vesper — front, LED clock display on",
        cols: 6,
        rows: 6,
        caption: "Plate 03.01 · Front · lit",
        captionPlacement: "overlay",
        fit: "contain",
      },
      {
        src: "/images/diffusers/vesper/front-no-light.png",
        alt: "Vesper — front, light off",
        cols: 6,
        rows: 6,
        caption: "Front · unlit",
        fit: "contain",
      },
      {
        src: "/images/diffusers/vesper/left-angle.png",
        alt: "Vesper — left three-quarter angle, lit",
        cols: 4,
        rows: 4,
        caption: "Left · lit",
        fit: "contain",
      },
      {
        src: "/images/diffusers/vesper/right-angle.png",
        alt: "Vesper — right three-quarter angle, lit",
        cols: 4,
        rows: 4,
        caption: "Right · lit",
        fit: "contain",
      },
      {
        src: "/images/diffusers/vesper/top.png",
        alt: "Vesper — top view with capacitive controls",
        cols: 4,
        rows: 4,
        caption: "Top · controls",
        fit: "contain",
      },
      {
        src: "/images/diffusers/vesper/left-angle-no-light.png",
        alt: "Vesper — left angle, light off",
        cols: 4,
        rows: 4,
        caption: "Left · unlit",
        fit: "contain",
      },
      {
        src: "/images/diffusers/vesper/right-angle-no-light.png",
        alt: "Vesper — right angle, light off",
        cols: 4,
        rows: 4,
        caption: "Right · unlit",
        fit: "contain",
      },
      {
        src: "/images/diffusers/vesper/cutout.png",
        alt: "Vesper — cutout view, internal mechanism",
        cols: 4,
        rows: 4,
        caption: "Cutout",
        fit: "contain",
      },
    ],
  },

  "voyage-diffuser": {
    headline: "In *detail.*",
    intro:
      "Three colourways. One body. The Voyage in Black, Gold, and Silver — and the knurled aluminium top that reads the same in every finish.",
    cells: [
      {
        src: "/images/diffusers/voyage/hero-1.jpg",
        alt: "The Voyage — knurled aluminium top, macro",
        cols: 8,
        rows: 6,
        caption: "Plate 03.01 · Knurled top",
        captionPlacement: "overlay",
      },
      {
        src: "/images/diffusers/voyage/hero-4.jpg",
        alt: "Two hands placing an oil bottle into the Voyage",
        cols: 4,
        rows: 6,
        caption: "Bottle · loaded",
      },
      {
        src: "/images/diffusers/voyage/gold-machine.jpg",
        alt: "The Voyage — gold finish with packaging",
        cols: 4,
        rows: 4,
        caption: "Gold",
      },
      {
        src: "/images/diffusers/voyage/black-machine.jpg",
        alt: "The Voyage — black finish",
        cols: 4,
        rows: 4,
        caption: "Black",
      },
      {
        src: "/images/diffusers/voyage/silver-machine.jpg",
        alt: "The Voyage — silver finish with accessories",
        cols: 4,
        rows: 4,
        caption: "Silver",
      },
      {
        src: "/images/diffusers/voyage/silver-detail.jpg",
        alt: "The Voyage — silver detail and oil reservoir",
        cols: 6,
        rows: 4,
        caption: "Reservoir · silver",
      },
      {
        src: "/images/diffusers/voyage/hero-3.jpg",
        alt: "The Voyage in gold with an oil refill on a white surface",
        cols: 6,
        rows: 4,
        caption: "Refill · gold",
      },
    ],
  },
};

/**
 * The catalog — image-heavy editorial spread of product details, shown on
 * diffuser PDPs after the In Motion video band. Replaces the older
 * <DetailGrid /> three-up surface with a 6–9 cell magazine mosaic.
 *
 * Suppressed for oils.
 */
export default function TheCatalog({ handle }: { handle: string }) {
  const config = CATALOG[handle];
  if (!config) return null;

  return (
    <section className="section-padding bg-paper">
      <Container size="wide">
        <Reveal>
          <header className="max-w-2xl mb-14 md:mb-20">
            <SectionLabel number="03" label="Plate 03 · The catalog" />
            <BigSerifTitle as="h2" size="lg" className="mt-7">
              {config.headline}
            </BigSerifTitle>
            {config.intro ? (
              <p className="mt-7 text-[14px] md:text-[15px] leading-[1.85] text-charcoal-soft max-w-[58ch]">
                {config.intro}
              </p>
            ) : null}
          </header>
        </Reveal>

        <Reveal delay={0.06}>
          <ImageMosaic cells={config.cells} gap={3} />
        </Reveal>
      </Container>
    </section>
  );
}
