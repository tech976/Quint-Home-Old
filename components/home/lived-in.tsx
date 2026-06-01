import Container from "@/components/shared/container";
import Reveal from "@/components/motion/reveal";
import { MosaicSpread } from "@/components/sensorial";

/**
 * Section 03 — Lived-in.
 *
 * The biggest magazine moment on the page. Nine lifestyle frames — six
 * brand mockups + three editorial scenes — assembled as a 3×3 mosaic
 * spread. No body copy. The captions are the writing.
 */
const CELLS = [
  {
    src: "/brand/mockups/05.jpeg",
    alt: "A sunlit drawing room with linen sofas and the Quint Home mark glimpsed in soft light",
    caption: "Drawing room",
  },
  {
    src: "/brand/mockups/06.jpg",
    alt: "A platform bed under soft curtains, plants reaching in from the corner",
    caption: "Bedroom",
  },
  {
    src: "/brand/mockups/07.jpg",
    alt: "The Atelier diffuser on a console beside a soft armchair, evening lamplight",
    caption: "The Atelier · evening",
  },
  {
    src: "/brand/mockups/08.jpg",
    alt: "The Studio on a console beside a leather sofa in soft afternoon light",
    caption: "The Studio · afternoon",
  },
  {
    src: "/brand/mockups/09.jpg",
    alt: "The Studio at the bedside in a sage-panelled bedroom",
    caption: "The Studio · bedside",
  },
  {
    src: "/brand/mockups/10.jpg",
    alt: "The Atelier in a hotel-like living room with framed art and palms",
    caption: "Hospitality",
    imageFocus: "30% center",
  },
  {
    src: "/images/lifestyle/scene-fireplace.jpg",
    alt: "Evening fireplace, slow embers, the room warming around it",
    caption: "The drawing room · winter",
  },
  {
    src: "/images/lifestyle/scene-marble-vase.jpg",
    alt: "Pale console with marble vase, the morning catching the rim",
    caption: "The console",
  },
  {
    src: "/images/lifestyle/scene-zen.jpg",
    alt: "Quiet reading room, low chair, an open book, late afternoon",
    caption: "The reading room",
  },
];

export default function LivedIn() {
  return (
    <section className="section-padding bg-white">
      <Container size="wide">
        <Reveal>
          <MosaicSpread
            eyebrow="03 / Lived-in"
            headline="Placed, *not stored.*"
            cells={CELLS}
          />
        </Reveal>
      </Container>
    </section>
  );
}
