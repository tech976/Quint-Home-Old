import Container from "@/components/shared/container";
import Reveal from "@/components/motion/reveal";
import EnquiryForm from "@/components/architects/enquiry-form";
import {
  BigSerifTitle,
  BrandSeal,
  FullBleedImage,
  ImageMosaic,
  ImagePair,
  SectionLabel,
} from "@/components/sensorial";
import type { MosaicCell } from "@/components/sensorial";

export const metadata = {
  title: "For Architects",
  description:
    "Quint Home for designers. A trade programme for interior architects, designers, and hospitality specifiers across India. Confidential pricing. Sample programmes. On-site commissioning.",
};

// Four image-led services. Each cell carries an overlay caption with a
// numbered label. Mockups 01 (wax seal), 02 (embossed paper), 04 (fabric
// tag) and 05 (product-in-room) form a brand-and-context mix.
const SERVICE_CELLS: MosaicCell[] = [
  {
    src: "/brand/mockups/01.jpeg",
    alt: "Wax-sealed envelope — the bespoke brief, drafted in-house",
    cols: 6,
    rows: 6,
    caption: "01 · Bespoke scent briefs",
    captionPlacement: "overlay",
  },
  {
    src: "/brand/mockups/02.jpeg",
    alt: "Embossed paper card — specifier-grade hardware specifications",
    cols: 6,
    rows: 6,
    caption: "02 · Commercial hardware",
    captionPlacement: "overlay",
  },
  {
    src: "/brand/mockups/04.jpeg",
    alt: "Fabric tag with the Quint Home monogram — discreet trade dossier",
    cols: 6,
    rows: 6,
    caption: "03 · Confidential trade pricing",
    captionPlacement: "overlay",
  },
  {
    src: "/brand/mockups/05.jpeg",
    alt: "Diffuser in a sunlit interior — on-site sampling at the schematic stage",
    cols: 6,
    rows: 6,
    caption: "04 · Discovery sets · on-site testing",
    captionPlacement: "overlay",
  },
];

export default function ForArchitectsPage() {
  return (
    <>
      {/* ──────────────────────────────────────────────────────────────
         A · Full-bleed opener — hospitality lifestyle, no header above
         ────────────────────────────────────────────────────────────── */}
      <FullBleedImage
        src="/brand/mockups/10.jpg"
        alt="A luxury living room with a Quint Home diffuser — hospitality-grade scenting at home"
        aspect="wide"
        dim="soft"
        overlayAlign="bottom-left"
        eyebrow="Trade · 01"
        headline="*Quint Home* for designers."
        caption="A trade programme for interior architects, designers, and hospitality specifiers."
      />

      {/* ──────────────────────────────────────────────────────────────
         B · What's included — 4-up image-led mosaic
         ────────────────────────────────────────────────────────────── */}
      <section className="section-padding">
        <Container size="wide">
          <div className="mb-12 md:mb-16">
            <Reveal>
              <SectionLabel number="02" label="What is included" />
            </Reveal>
            <Reveal delay={0.05}>
              <BigSerifTitle as="h2" size="xl" className="mt-7 max-w-[22ch]">
                {"Four ways we *work with practices.*"}
              </BigSerifTitle>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <ImageMosaic gap={3} cells={SERVICE_CELLS} />
          </Reveal>

          <Reveal delay={0.15}>
            <p className="mt-14 md:mt-20 font-display italic text-[18px] md:text-[22px] leading-[1.55] text-charcoal/85 max-w-[44ch]">
              Confidential pricing. Sample programmes.{" "}
              <span className="text-clay">On-site commissioning.</span>
            </p>
          </Reveal>
        </Container>
      </section>

      {/* ──────────────────────────────────────────────────────────────
         C · Featured project — Bandra hotel (ImagePair, left-heavy)
         ────────────────────────────────────────────────────────────── */}
      <section className="border-t border-line-soft section-padding">
        <Container size="wide">
          <Reveal>
            <ImagePair
              split="left-heavy"
              aspect="tall"
              left={{
                src: "/images/lifestyle/scene-sofa-warm.jpg",
                alt: "A warm, lived-in living room — material palette and considered air",
                caption: "Bandra · 2026",
              }}
              right={{
                src: "/images/lifestyle/scene-living.jpg",
                alt: "A boutique hotel lounge — public floor at dusk",
                caption: "Case study · public floor",
              }}
            />
          </Reveal>

          <div className="mt-14 md:mt-20 grid grid-cols-1 lg:grid-cols-12 gap-y-8 lg:gap-x-16 items-start">
            <div className="lg:col-span-6">
              <Reveal>
                <SectionLabel number="03" label="Case study · Hospitality" />
              </Reveal>
              <Reveal delay={0.05}>
                <BigSerifTitle as="h2" size="lg" className="mt-7">
                  {"A boutique hotel in *Bandra*, opening 2026."}
                </BigSerifTitle>
              </Reveal>
            </div>
            <div className="lg:col-span-5 lg:col-start-8 lg:pt-4">
              <Reveal delay={0.1}>
                <p className="text-[14px] md:text-[15px] leading-[1.85] text-charcoal-soft max-w-[44ch]">
                  A 26-room boutique commissioned three signature scents —
                  public floors, suites, and the rooftop pool deck — developed
                  in-house, delivered with on-site commissioning and a
                  six-month review.
                </p>
              </Reveal>
              <Reveal delay={0.15}>
                <p className="mt-8 text-[10px] tracking-[0.32em] uppercase text-charcoal-soft">
                  Full case study available on request
                </p>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      {/* ──────────────────────────────────────────────────────────────
         D · Discovery kit — ImagePair, right-heavy
         ────────────────────────────────────────────────────────────── */}
      <section className="section-padding">
        <Container size="wide">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-y-12 md:gap-x-3 items-center">
            {/* Left col-5 = editorial copy */}
            <div className="md:col-span-5">
              <Reveal>
                <SectionLabel number="04" label="The discovery kit" />
              </Reveal>
              <Reveal delay={0.05}>
                <BigSerifTitle as="h2" size="lg" className="mt-7">
                  {"A small wooden box, *nine bottles, sent to your studio.*"}
                </BigSerifTitle>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-8 text-[14px] md:text-[15px] leading-[1.85] text-charcoal-soft max-w-[44ch]">
                  The full Atelier and Studio ranges in 10ml glass, a reference
                  card mapping each scent to rooms and hours, and the
                  hotel-credential dossier.
                </p>
              </Reveal>
              <Reveal delay={0.14}>
                <p className="mt-6 text-[14px] md:text-[15px] leading-[1.85] text-charcoal-soft max-w-[44ch]">
                  Available to verified trade partners on request,{" "}
                  <span className="italic text-clay">courier-paid by us.</span>
                </p>
              </Reveal>
            </div>

            {/* Right col-7 = the brand seal frame */}
            <div className="md:col-span-7">
              <Reveal delay={0.12}>
                <BrandSeal
                  src={4}
                  alt="Quint Home discovery kit — fabric tag and ribbon detail"
                  caption="Sample kit · courier-paid"
                  aspect="landscape"
                />
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      {/* ──────────────────────────────────────────────────────────────
         E · Enquiry — dark void band, existing EnquiryForm preserved
         ────────────────────────────────────────────────────────────── */}
      <section className="section-padding bg-void text-ivory">
        <Container size="wide">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-12 lg:gap-x-16 items-start">
            <div className="lg:col-span-5">
              <Reveal>
                <p className="text-[10px] tracking-[0.32em] uppercase text-ivory/60">
                  <span className="text-clay">05</span>
                  <span className="text-clay/40 mx-2">/</span>
                  Enquire
                </p>
              </Reveal>
              <Reveal delay={0.05}>
                <h2 className="font-display mt-8 text-[40px] md:text-[64px] leading-[0.98] tracking-[-0.018em]">
                  Tell us about your{" "}
                  <span className="italic font-light text-clay">project.</span>
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-8 text-[14px] md:text-[15px] leading-[1.85] text-ivory/75 max-w-[44ch]">
                  A short brief is enough. We&rsquo;ll respond within two
                  business days with proposals and indicative trade pricing.
                </p>
              </Reveal>
              <Reveal delay={0.15}>
                <div className="mt-10 border-t border-ivory/15 pt-6 text-[11px] tracking-[0.18em] uppercase text-ivory/55 space-y-2">
                  <p>Mumbai · Bangalore · Delhi · on request</p>
                  <p>Pan-India commissioning</p>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-7">
              <EnquiryForm />
            </div>
          </div>
        </Container>
      </section>

      {/* ──────────────────────────────────────────────────────────────
         F · Closing strip — hairline-bordered footer
         ────────────────────────────────────────────────────────────── */}
      <section className="py-10 md:py-14 border-t border-line-soft">
        <Container size="wide">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-y-3 text-[10px] tracking-[0.32em] uppercase text-charcoal-soft">
            <p>For urgent enquiries</p>
            <p className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <a
                href="https://wa.me/919819345550"
                className="text-charcoal hover:text-clay transition-colors"
              >
                WhatsApp · +91 98193 45550
              </a>
              <span aria-hidden className="text-clay/40">
                ·
              </span>
              <a
                href="mailto:semilr@hotmail.com"
                className="text-charcoal hover:text-clay transition-colors"
              >
                semilr@hotmail.com
              </a>
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}
