import Link from "next/link";
import Container from "@/components/shared/container";
import Reveal from "@/components/motion/reveal";
import {
  BigSerifTitle,
  ImagePair,
  SectionLabel,
} from "@/components/sensorial";

/**
 * Section 05 — The Origin.
 *
 * Two images side by side — a founder-scene lifestyle frame and the
 * embossed-paper brand seal — with a tight italic-serif title between
 * them and a single two-line italic quote. The long-form story lives on
 * the about page; this section is a portrait, not a chapter.
 */
export default function Origin() {
  return (
    <section className="section-padding bg-stardust">
      <Container size="wide">
        <Reveal>
          <header className="max-w-3xl">
            <SectionLabel number="05" label="The origin" />
            <BigSerifTitle as="h2" size="xl" className="mt-7">
              {"It started at the *Taj Lake Palace.*"}
            </BigSerifTitle>
          </header>
        </Reveal>

        {/* IMAGE PAIR — founder-scene + brand seal */}
        <Reveal>
          <div className="mt-14 md:mt-20">
            <ImagePair
              split="left-heavy"
              aspect="tall"
              left={{
                src: "/brand/mockups/07.jpg",
                alt: "The Atelier diffuser on a console beside a soft armchair, evening lamplight — a founder's room",
                caption: "Plate 02 · Mumbai · 2026",
              }}
              right={{
                src: "/brand/mockups/02.jpeg",
                alt: "Embossed Quint Home paper card carrying the monogram pressed into cotton stock",
                caption: "The seal · embossed paper",
              }}
            />
          </div>
        </Reveal>

        {/* ONE ITALIC QUOTE — short, no body paragraphs */}
        <Reveal>
          <figure className="mt-20 md:mt-28 max-w-3xl">
            <blockquote className="font-display font-light italic text-[28px] md:text-[40px] leading-[1.18] tracking-[-0.014em] text-charcoal">
              <p>
                Hotels understand something most of us don&rsquo;t.
                <br className="hidden md:block" />
                {" "}
                <span className="text-clay">
                  Scent is the invisible layer of luxury.
                </span>
              </p>
            </blockquote>
            <figcaption className="mt-7 flex items-center gap-3 text-[10px] tracking-[0.32em] uppercase text-charcoal-soft">
              <span aria-hidden className="h-px w-8 bg-clay/70" />
              Semil R. Rambhiya · Founder
            </figcaption>
          </figure>
        </Reveal>

        {/* CTA */}
        <Reveal>
          <div className="mt-14 md:mt-16">
            <Link
              href="/about"
              className="group inline-flex items-center gap-3 text-[10px] tracking-[0.32em] uppercase text-charcoal hover:text-clay transition-colors duration-300"
            >
              <span className="inline-block h-px w-8 bg-current transition-all duration-500 group-hover:w-12" />
              Read the full story
              <span aria-hidden>→</span>
            </Link>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
