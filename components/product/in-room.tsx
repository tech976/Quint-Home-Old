import Container from "@/components/shared/container";
import Reveal from "@/components/motion/reveal";
import { MosaicSpread, SectionLabel } from "@/components/sensorial";

type Cell = {
  src: string;
  alt: string;
  caption: string;
};

/**
 * Per-handle lifestyle spread — 6 cells per product, drawn from the V2
 * preview mockups + the lifestyle photo library + per-product scene shots.
 * Rendered by <MosaicSpread /> as an asymmetric editorial mosaic.
 *
 * The mockup library used:
 *   05–10 — V2 preview mockups (rooms, hospitality, bedrooms)
 *   /images/lifestyle/scene-* — atmosphere shots
 *   /images/diffusers/<handle>/scene-* — per-product context
 */
const FRAMES: Record<string, Cell[]> = {
  "atelier-diffuser": [
    {
      src: "/brand/mockups/07.jpg",
      alt: "The Atelier on a console beside an armchair, evening light",
      caption: "Drawing room · evening",
    },
    {
      src: "/brand/mockups/10.jpg",
      alt: "The Atelier in a hotel-like living room with framed art and palms",
      caption: "Hospitality · daytime",
    },
    {
      src: "/images/lifestyle/scene-fireplace.jpg",
      alt: "A warm fireplace setting with the Atelier nearby",
      caption: "Living room · winter",
    },
    {
      src: "/images/lifestyle/scene-living.jpg",
      alt: "A warm living room scene",
      caption: "Living room · evening",
    },
    {
      src: "/images/lifestyle/scene-sofa-warm.jpg",
      alt: "A sofa in warm afternoon light",
      caption: "Sofa · afternoon",
    },
    {
      src: "/brand/mockups/05.jpeg",
      alt: "An identity mockup — the Atelier in a curated room",
      caption: "Set · plate 05",
    },
  ],

  "studio-diffuser": [
    {
      src: "/brand/mockups/09.jpg",
      alt: "The Studio on a bedside table in a sage-panelled bedroom",
      caption: "Bedroom · night",
    },
    {
      src: "/brand/mockups/08.jpg",
      alt: "The Studio on a console beside a leather sofa",
      caption: "Drawing room · afternoon",
    },
    {
      src: "/images/lifestyle/scene-bedroom.jpg",
      alt: "A calm bedroom with the Studio plugged into a wall socket",
      caption: "Bedroom · day",
    },
    {
      src: "/images/lifestyle/scene-bedside-sleep.jpg",
      alt: "A bedside table at sleep hour",
      caption: "Bedside · sleep",
    },
    {
      src: "/images/lifestyle/scene-console.jpg",
      alt: "A studio console with small objects",
      caption: "Console · evening",
    },
    {
      src: "/brand/mockups/05.jpeg",
      alt: "An identity mockup — the Studio in a curated room",
      caption: "Set · plate 05",
    },
  ],

  "linen-diffuser": [
    {
      src: "/images/diffusers/linen/lifestyle-tea.jpg",
      alt: "The Linen on a tea-table at golden hour, amber base aglow",
      caption: "Tea-table · golden hour",
    },
    {
      src: "/images/diffusers/linen/in-room.jpg",
      alt: "The Linen in a sunlit room beside peonies",
      caption: "Sunlit room · morning",
    },
    {
      src: "/brand/mockups/06.jpg",
      alt: "A bedroom with soft curtains, plants, and bedside light",
      caption: "Bedroom · day",
    },
    {
      src: "/images/lifestyle/scene-zen.jpg",
      alt: "A quiet zen interior",
      caption: "Zen interior · afternoon",
    },
    {
      src: "/images/lifestyle/scene-marble-vase.jpg",
      alt: "A marble surface with a sculptural vase",
      caption: "Marble · still",
    },
    {
      src: "/images/diffusers/linen/lifestyle-laid.jpg",
      alt: "The Linen on lace tablecloth in soft afternoon light",
      caption: "Lace · afternoon",
    },
  ],

  "vesper-diffuser": [
    {
      src: "/images/lifestyle/scene-bedroom.jpg",
      alt: "A calm bedroom with the Vesper on the bedside",
      caption: "Bedside · night",
    },
    {
      src: "/images/lifestyle/scene-night-sleep.jpg",
      alt: "A bedside scene at sleep hour",
      caption: "Bedside · sleep",
    },
    {
      src: "/images/lifestyle/scene-bedside-sleep.jpg",
      alt: "A bedside table in low evening light",
      caption: "Evening · low light",
    },
    {
      src: "/images/diffusers/vesper/scene-1.jpg",
      alt: "The Vesper on a dark wood bedside, ambient evening glow",
      caption: "Scene · ambient",
    },
    {
      src: "/images/diffusers/vesper/scene-2.jpg",
      alt: "The Vesper composed in a bedroom with a low warm lamp",
      caption: "Scene · low lamp",
    },
    {
      src: "/images/diffusers/vesper/scene-3.jpg",
      alt: "The Vesper at the bedside with a book and reading lamp",
      caption: "Scene · book and lamp",
    },
  ],

  "voyage-diffuser": [
    {
      src: "/brand/mockups/10.jpg",
      alt: "The Voyage among palms in a hospitality lounge",
      caption: "Hospitality · daytime",
    },
    {
      src: "/images/diffusers/voyage/hero-2.jpg",
      alt: "The Voyage on a hotel suite surface",
      caption: "Suite · surface",
    },
    {
      src: "/images/diffusers/voyage/hero-4.jpg",
      alt: "Hands loading a refill bottle into the Voyage",
      caption: "Refill · in hand",
    },
    {
      src: "/images/lifestyle/scene-console.jpg",
      alt: "A studio console with objects in evening light",
      caption: "Studio · console",
    },
    {
      src: "/images/lifestyle/scene-marble-vase.jpg",
      alt: "A weekend home interior with stone and marble surfaces",
      caption: "Weekend home · afternoon",
    },
    {
      src: "/images/lifestyle/scene-sofa-warm.jpg",
      alt: "A sofa in warm afternoon light, the Voyage on a side table",
      caption: "Sofa · afternoon",
    },
  ],
};

/**
 * In real rooms — magazine-mosaic of 6 lifestyle scenes per diffuser.
 * Drawn from the V2 preview mockups + the lifestyle photo library +
 * per-product scene shots. Suppressed for products without a frame set.
 */
export default function InRoom({
  handle,
  title,
}: {
  handle: string;
  title: string;
}) {
  const frames = FRAMES[handle];
  if (!frames) return null;

  // Strip a leading "The " for a slightly more cinematic headline.
  const titleClean = title.replace(/^The\s+/i, "");

  return (
    <section className="section-padding bg-paper">
      <Container size="wide">
        <Reveal>
          <header className="max-w-2xl mb-12 md:mb-16">
            <SectionLabel number="05" label="Plate 05 · In real rooms" />
          </header>
        </Reveal>

        <Reveal delay={0.06}>
          <MosaicSpread
            headline={`The ${titleClean} in real *rooms.*`}
            cells={frames}
          />
        </Reveal>
      </Container>
    </section>
  );
}
