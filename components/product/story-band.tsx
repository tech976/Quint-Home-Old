import Image from "next/image";
import Container from "@/components/shared/container";
import Reveal from "@/components/motion/reveal";
import {
  BigSerifTitle,
  FullBleedImage,
  SectionLabel,
} from "@/components/sensorial";

type StoryBandContent = {
  /** Top half — the asymmetric image+text pairing. */
  image: string;
  alt: string;
  plate: string;
  number: string;
  label: string;
  /** Title — use `*…*` for italic-clay emphasis runs. */
  title: string;
  /** One tight paragraph — short, declarative. */
  body: string;
  /** Bottom half — full-bleed lifestyle moment. */
  bleed: {
    src: string;
    alt: string;
    eyebrow: string;
    caption: string;
  };
};

const CONTENT: Record<string, StoryBandContent> = {
  "atelier-diffuser": {
    image: "/brand/mockups/07.jpg",
    alt: "The Atelier diffuser on a console beside a soft armchair, evening lamplight",
    plate: "Plate 02 · The Atelier · In a room",
    number: "02",
    label: "The object",
    title: "A device, *not an appliance.*",
    body:
      "A sculpted cream tower over a warm champagne base, two amber oil chambers visible through the body — full and quiet, like a decanter on a shelf. Cold-air nebulization replaces the gurgling water of the ultrasonic generation; the mist comes out dry, the oil leaves the bottle as it entered, without dilution.",
    bleed: {
      src: "/brand/mockups/07.jpg",
      alt: "The Atelier diffuser in a fully composed drawing room — full bleed",
      eyebrow: "The Atelier",
      caption: "Plate 02 · drawing room",
    },
  },

  "studio-diffuser": {
    image: "/brand/mockups/09.jpg",
    alt: "The Studio diffuser on a bedside table in a sage-panelled bedroom, soft lamplight",
    plate: "Plate 02 · The Studio · In a room",
    number: "02",
    label: "The object",
    title: "A small, *considered* outlet.",
    body:
      "The Studio rotates on any wall socket — a compact white form for the rooms that don't ask for a centrepiece. One bottle, up to thirty days. A scheduled morning, an evening lower. Plug it in once, choose a scent, leave it to the app.",
    bleed: {
      src: "/brand/mockups/09.jpg",
      alt: "The Studio in a sage-panelled bedroom — full bleed",
      eyebrow: "The Studio",
      caption: "Plate 02 · bedroom",
    },
  },

  "linen-diffuser": {
    image: "/images/diffusers/linen/in-room.jpg",
    alt: "The Linen diffuser on a sunlit tabletop beside peonies and daisies",
    plate: "Plate 02 · The Linen · In a room",
    number: "02",
    label: "The object",
    title: "Soft to the *touch.* Cordless to the *room.*",
    body:
      "A finely-woven fabric sleeve over a cylindrical body — closer to a vessel than a device. The oil bottle lifts out from the top in a single motion; no twisting, no spill. Cordless within the room, charged on its disc, the mist a dry whisper.",
    bleed: {
      src: "/images/diffusers/linen/lifestyle-tea.jpg",
      alt: "The Linen on a tea-table at golden hour — full bleed",
      eyebrow: "The Linen",
      caption: "Plate 02 · tea-table",
    },
  },

  "vesper-diffuser": {
    image: "/images/diffusers/vesper/front.png",
    alt: "The Vesper bedside cube with the LED time display reading 08:00",
    plate: "Plate 02 · The Vesper · The bedside",
    number: "02",
    label: "The object",
    title: "A clock, *and a quieter morning.*",
    body:
      "A black tempered glass face with a soft, low-glare LED time display, a warm amber wash from the base, capacitive controls along the top edge. The first thing you turn off and the last thing you set — Temple Dusk in the evening, First Light at dawn.",
    bleed: {
      src: "/images/diffusers/vesper/scene-1.jpg",
      alt: "The Vesper at the bedside in ambient evening glow — full bleed",
      eyebrow: "The Vesper",
      caption: "Plate 02 · bedside",
    },
  },

  "voyage-diffuser": {
    image: "/images/diffusers/voyage/gold-machine.jpg",
    alt: "The Voyage diffuser in gold finish, with packaging and accessories laid out",
    plate: "Plate 02 · The Voyage · Carried",
    number: "02",
    label: "The object",
    title: "Aerospace-grade. *Pocketable, almost.*",
    body:
      "Machined from aerospace-grade aluminium, finished in Black, Gold, and Silver. A 2,200mAh lithium battery runs it over a hundred hours; the disc base charges in three and a half. Built for the rooms you do not own — a weekend home, a hotel suite, a studio that for a week will be yours.",
    bleed: {
      src: "/images/diffusers/voyage/hero-1.jpg",
      alt: "The Voyage's knurled aluminium top — full bleed macro",
      eyebrow: "The Voyage",
      caption: "Plate 02 · knurled top",
    },
  },
};

/**
 * Editorial story band — diffuser PDPs only. Asymmetric image + narrative
 * pairing, then a full-bleed lifestyle moment beneath. Tightened to a single
 * paragraph of copy per product.
 */
export default function StoryBand({ handle }: { handle: string }) {
  const content = CONTENT[handle];
  if (!content) return null;

  return (
    <section className="bg-white">
      <div className="section-padding">
        <Container size="wide">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-10 lg:gap-x-16 items-center">
            {/* Lifestyle image — left on desktop */}
            <Reveal className="lg:col-span-7">
              <figure className="relative aspect-[4/5] w-full overflow-hidden bg-stardust-soft">
                <Image
                  src={content.image}
                  alt={content.alt}
                  fill
                  sizes="(min-width: 1024px) 58vw, 100vw"
                  className="object-cover"
                />
                <figcaption className="absolute bottom-5 left-5 text-[10px] tracking-[0.32em] uppercase text-ivory/85">
                  {content.plate}
                </figcaption>
              </figure>
            </Reveal>

            {/* Narrative — right column, one paragraph only */}
            <Reveal delay={0.06} className="lg:col-span-5">
              <SectionLabel number={content.number} label={content.label} />
              <BigSerifTitle as="h2" size="lg" className="mt-7">
                {content.title}
              </BigSerifTitle>
              <p className="mt-7 text-[14px] md:text-[15px] leading-[1.9] text-charcoal-soft max-w-[52ch]">
                {content.body}
              </p>
            </Reveal>
          </div>
        </Container>
      </div>

      {/* Full-bleed lifestyle moment — breaks out of the container */}
      <Reveal>
        <FullBleedImage
          src={content.bleed.src}
          alt={content.bleed.alt}
          aspect="wide"
          dim="soft"
          overlayAlign="bottom-right"
          eyebrow={content.bleed.eyebrow}
          caption={content.bleed.caption}
        />
      </Reveal>
    </section>
  );
}
