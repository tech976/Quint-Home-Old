import Link from "next/link";
import Container from "@/components/shared/container";
import Reveal from "@/components/motion/reveal";
import {
  BigSerifTitle,
  FullBleedImage,
  ImageMosaic,
  ImagePair,
  ImageStripScroll,
  MosaicSpread,
  PullQuote,
  SectionLabel,
  type MosaicCell,
} from "@/components/sensorial";

export const metadata = {
  title: "About",
  description:
    "Quint Home was born from a corridor in Udaipur — and the simple question of why our homes don't smell like the world's great hotels. A premium home fragrance brand from Mumbai.",
};

// ──────────────────────────────────────────────────────────────────────
// Section 02 · five corridors mosaic — 8 cells (5 hotel scenes + 3 textures)
// ──────────────────────────────────────────────────────────────────────
const CORRIDORS: ReadonlyArray<{
  src: string;
  alt: string;
  caption: string;
}> = [
  {
    src: "/images/lifestyle/scene-marble-vase.jpg",
    alt: "Marble and a single white bloom — Taj Lake Palace mood",
    caption: "Taj Lake Palace · jasmine · stone",
  },
  {
    src: "/brand/mockups/02.jpeg",
    alt: "Embossed Quint Home paper — debossed monogram",
    caption: "Brand texture · embossed paper",
  },
  {
    src: "/images/lifestyle/scene-fireplace.jpg",
    alt: "Las Vegas evening warmth — Aria mood",
    caption: "Aria · cypress · gold",
  },
  {
    src: "/images/lifestyle/scene-zen.jpg",
    alt: "Open plains light — Four Seasons Safari Lodge mood",
    caption: "Four Seasons · baobab · plains",
  },
  {
    src: "/brand/mockups/01.jpeg",
    alt: "Quint Home wax seal — monogram on warm paper",
    caption: "Brand texture · wax seal",
  },
  {
    src: "/images/lifestyle/scene-evening.jpg",
    alt: "Ancient stone at dusk — Alila Fort Bishangarh mood",
    caption: "Alila · ancient stone · jasmine",
  },
  {
    src: "/brand/mockups/04.jpeg",
    alt: "Quint Home fabric tag — monogram on natural cloth",
    caption: "Brand texture · fabric tag",
  },
  {
    src: "/images/lifestyle/scene-sofa-warm.jpg",
    alt: "Sea-breeze warmth — Ritz-Carlton Nusa Dua mood",
    caption: "Ritz-Carlton · frangipani · sea breeze",
  },
];

// ──────────────────────────────────────────────────────────────────────
// Section 07 · five hotels gallery (horizontal strip)
// ──────────────────────────────────────────────────────────────────────
const HOTEL_RAIL: ReadonlyArray<{
  src: string;
  alt: string;
  caption: string;
}> = [
  {
    src: "/images/lifestyle/scene-day-night.jpg",
    alt: "Lake Palace, Udaipur — first light",
    caption: "Taj Lake Palace · Udaipur",
  },
  {
    src: "/images/lifestyle/scene-console.jpg",
    alt: "Aria, Las Vegas — quiet lobby corner",
    caption: "The Aria · Las Vegas",
  },
  {
    src: "/images/lifestyle/scene-bedside-sleep.jpg",
    alt: "Four Seasons Safari Lodge — canvas interior",
    caption: "Four Seasons · Serengeti",
  },
  {
    src: "/images/lifestyle/scene-sofa-warm.jpg",
    alt: "Alila Fort Bishangarh — drawing room at dusk",
    caption: "Alila Fort · Bishangarh",
  },
  {
    src: "/images/lifestyle/scene-night-sleep.jpg",
    alt: "Ritz-Carlton Nusa Dua — bedroom by the sea",
    caption: "Ritz-Carlton · Nusa Dua",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* ──────────────────────────────────────────────────────────────
         01 · Opening full-bleed moment — flush at the top of the page.
         ────────────────────────────────────────────────────────────── */}
      <FullBleedImage
        src="/brand/mockups/05.jpeg"
        alt="A sunlit interior with the Quint Home wordmark visible — the first paragraph of the answer"
        aspect="wide"
        dim="soft"
        overlayAlign="bottom-left"
        eyebrow="About · 01"
        headline="From a *corridor* in Udaipur."
        caption="2023 · The first question"
      />

      {/* ──────────────────────────────────────────────────────────────
         02 · The five corridors — magazine spread (8 cells)
         ────────────────────────────────────────────────────────────── */}
      <section className="section-padding">
        <Container size="wide">
          <Reveal>
            <MosaicSpread
              eyebrow="02 / Five corridors"
              headline="Five hotels. *Three continents.* One question."
              cells={CORRIDORS.map((c) => ({
                src: c.src,
                alt: c.alt,
                caption: c.caption,
              }))}
            />
          </Reveal>
        </Container>
      </section>

      {/* ──────────────────────────────────────────────────────────────
         03 · The question — pull quote on white breath
         ────────────────────────────────────────────────────────────── */}
      <section className="section-padding bg-white">
        <Container size="narrow">
          <Reveal>
            <PullQuote attribution="Semil R. Rambhiya, 2023">
              Why do our homes smell like nothing while the world&rsquo;s great
              hotels smell extraordinary?
            </PullQuote>
          </Reveal>
        </Container>
      </section>

      {/* ──────────────────────────────────────────────────────────────
         04 · Quintessence — split editorial
         ────────────────────────────────────────────────────────────── */}
      <section className="pb-24 md:pb-32">
        <Container size="wide">
          <div className="max-w-2xl mb-12 md:mb-16">
            <Reveal>
              <SectionLabel number="04" label="The name" />
            </Reveal>
            <Reveal delay={0.05}>
              <BigSerifTitle as="h2" size="xl" className="mt-8">
                {"Quint. From *quintessence.*"}
              </BigSerifTitle>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-8 font-display italic text-[18px] md:text-[22px] leading-[1.55] text-charcoal/85 tracking-[-0.005em] max-w-[52ch]">
                The fifth element. The purest essence. The shape an idea takes
                when nothing else can be removed.
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.15}>
            <ImagePair
              split="equal"
              aspect="square"
              left={{
                src: "/brand/mockups/02.jpeg",
                alt: "Embossed Quint Home monogram on warm paper",
                caption: "Plate 02 · Embossed paper",
              }}
              right={{
                src: "/brand/mockups/04.jpeg",
                alt: "Quint Home monogram on natural fabric tag",
                caption: "Plate 03 · Fabric tag",
              }}
            />
          </Reveal>
        </Container>
      </section>

      {/* ──────────────────────────────────────────────────────────────
         05 · Mission + Vision — image-led 12-col spread
         ────────────────────────────────────────────────────────────── */}
      <section className="border-t border-line-soft pt-24 md:pt-32 pb-24 md:pb-32">
        <Container size="wide">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-12 lg:gap-x-12 items-stretch">
            {/* Large lifestyle scene (left, col-7) */}
            <div className="lg:col-span-7">
              <Reveal>
                <ImageMosaic
                  gap={3}
                  cells={[
                    {
                      src: "/images/lifestyle/scene-living.jpg",
                      alt: "A lived-in living room — light, stone, considered air",
                      cols: 12,
                      rows: 8,
                      caption: "Plate 04 · The room the brand is for",
                      captionPlacement: "below",
                    } satisfies MosaicCell,
                  ]}
                />
              </Reveal>
            </div>

            {/* Two short editorial text blocks stacked right (col-5) */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-y-12">
              <div>
                <Reveal>
                  <SectionLabel number="05" label="Our mission" />
                </Reveal>
                <Reveal delay={0.05}>
                  <BigSerifTitle as="h2" size="lg" className="mt-6">
                    {
                      "To give India's *design-conscious homes* access to hotel-grade fragrance."
                    }
                  </BigSerifTitle>
                </Reveal>
              </div>
              <div className="border-t border-line-soft pt-10">
                <Reveal>
                  <SectionLabel number="06" label="Our vision" />
                </Reveal>
                <Reveal delay={0.05}>
                  <BigSerifTitle as="h2" size="lg" className="mt-6">
                    {"India's *defining* premium scenting brand."}
                  </BigSerifTitle>
                </Reveal>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ──────────────────────────────────────────────────────────────
         06 · The founder — ImagePair, left-heavy, tall
         ────────────────────────────────────────────────────────────── */}
      <section className="section-padding bg-ivory">
        <Container size="wide">
          <div className="max-w-2xl mb-12 md:mb-16">
            <Reveal>
              <SectionLabel number="07" label="The founder" />
            </Reveal>
            <Reveal delay={0.05}>
              <BigSerifTitle as="h2" size="xl" className="mt-8">
                {"A *Mumbai* hand on the work."}
              </BigSerifTitle>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <ImagePair
              split="left-heavy"
              aspect="tall"
              left={{
                src: "/images/lifestyle/scene-evening.jpg",
                alt: "An interior at dusk — the founder's preferred hour",
                caption: "The founder · Mumbai",
              }}
              right={{
                src: "/brand/mockups/04.jpeg",
                alt: "Quint Home monogram on natural fabric tag",
                caption: "Quint Home · monogram",
              }}
            />
          </Reveal>

          <Reveal delay={0.2}>
            <p className="mt-10 font-display italic text-[14px] md:text-[15px] tracking-[0.02em] text-charcoal/70">
              Semil R. Rambhiya · Founder · Rusera Lifestyle
            </p>
          </Reveal>
        </Container>
      </section>

      {/* ──────────────────────────────────────────────────────────────
         07 · The five hotels gallery — horizontal scroll-snap rail
         ────────────────────────────────────────────────────────────── */}
      <section className="section-padding">
        <Container size="wide">
          <div className="max-w-2xl mb-12 md:mb-16">
            <Reveal>
              <SectionLabel number="08" label="The five corridors, again" />
            </Reveal>
            <Reveal delay={0.05}>
              <BigSerifTitle as="h2" size="xl" className="mt-8">
                {"A *short walk* through the answer."}
              </BigSerifTitle>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <ImageStripScroll
              aspect="tall"
              cellWidthLg={360}
              cells={HOTEL_RAIL.map((h) => ({
                src: h.src,
                alt: h.alt,
                caption: h.caption,
              }))}
            />
          </Reveal>
        </Container>
      </section>

      {/* ──────────────────────────────────────────────────────────────
         08 · Closing CTA — full-bleed warmth, clickable
         ────────────────────────────────────────────────────────────── */}
      <Link
        href="/shop?category=oil"
        aria-label="Shop the Quint Home fragrance range"
        className="block group"
      >
        <FullBleedImage
          src="/images/lifestyle/scene-fireplace.jpg"
          alt="A warm interior at dusk — begin with a single bottle"
          aspect="wide"
          dim="soft"
          overlayAlign="center"
          headline="Begin with a *single bottle.*"
          caption="Shop the fragrance range →"
        />
      </Link>
    </>
  );
}
