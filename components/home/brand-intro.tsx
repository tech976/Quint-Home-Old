import Container from "@/components/shared/container";
import Reveal from "@/components/motion/reveal";
import Monogram from "@/components/shared/monogram";
import { BigSerifTitle, MosaicSpread } from "@/components/sensorial";

/**
 * Section — Brand intro ("Air, Elevated").
 *
 * Reads like a magazine masthead spread that follows the hero film. A
 * 5/7 split: a small monogram + a giant serif statement on the left,
 * a six-cell asymmetric mosaic of identity and lifestyle frames on the
 * right. Image-heavy by design — text is the caption, not the headline.
 */
const CELLS = [
  {
    src: "/brand/mockups/01.jpeg",
    alt: "An amber Quint Home bottle sealed with hot wax bearing the monogram",
    caption: "Wax · sealed by hand",
  },
  {
    src: "/brand/mockups/02.jpeg",
    alt: "Embossed Quint Home paper card with the monogram pressed into cotton stock",
    caption: "Paper · embossed",
  },
  {
    src: "/images/lifestyle/scene-fireplace.jpg",
    alt: "Evening light over a warm interior with a slow fire and lived-in textures",
    caption: "The drawing room · winter",
  },
  {
    src: "/brand/mockups/03.jpeg",
    alt: "A second wax seal, the monogram set into a soft crimson disc",
    caption: "Seal · close",
  },
  {
    src: "/brand/mockups/04.jpeg",
    alt: "A cotton fabric tag carrying the Quint Home wordmark and a hand-stitched edge",
    caption: "Tag · stitched",
  },
  {
    src: "/images/lifestyle/scene-marble-vase.jpg",
    alt: "A pale console with marble vase and quiet morning light against linen walls",
    caption: "The console · morning",
  },
];

export default function BrandIntro() {
  return (
    <section className="section-padding bg-white">
      <Container size="wide">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-14 lg:gap-x-12 items-start">
          {/* LEFT — monogram + masthead serif */}
          <div className="lg:col-span-5 lg:sticky lg:top-32">
            <Reveal>
              <div className="flex items-center gap-4">
                <Monogram variant="dark" width={56} />
                <span className="h-px w-12 bg-clay/60" aria-hidden />
                <span className="text-[10px] tracking-[0.32em] uppercase text-charcoal-soft">
                  01 · Quint Home
                </span>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <BigSerifTitle as="h2" size="mega" className="mt-10">
                {"Air, *Elevated.*"}
              </BigSerifTitle>
            </Reveal>

            <Reveal delay={0.16}>
              <p className="mt-8 max-w-[36ch] font-display font-light text-[18px] md:text-[20px] leading-[1.45] text-charcoal-soft">
                Hotel-grade fragrance from Mumbai. The room remembers.
              </p>
            </Reveal>

            <Reveal delay={0.22}>
              <span className="caption-strip mt-12 text-[10px] tracking-[0.32em] uppercase text-charcoal-soft">
                Founded · Mumbai · 2026
              </span>
            </Reveal>
          </div>

          {/* RIGHT — six-cell mosaic spread */}
          <div className="lg:col-span-7">
            <Reveal>
              <MosaicSpread cells={CELLS} />
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
