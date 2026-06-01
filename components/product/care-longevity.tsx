import Container from "@/components/shared/container";
import Reveal from "@/components/motion/reveal";
import { BigSerifTitle, SectionLabel } from "@/components/sensorial";

type Card = {
  label: string;
  title: string;
  body: string;
};

const CARDS: Card[] = [
  {
    label: "Material care",
    title: "Wipe with a soft, dry cloth.",
    body: "The cream housing is solvent-finished. No water, no harsh sprays — a dry microfibre is enough. Avoid direct sun on the body for prolonged hours.",
  },
  {
    label: "Oil compatibility",
    title: "Quint Home oils only.",
    body: "Designed and tested with our 70–90% IFRA-compliant oils. Third-party blends will affect the nebulizer and shorten device life. Refills run 60–120 days at a moderate schedule.",
  },
  {
    label: "Lifespan",
    title: "Two years of normal use.",
    body: "Engineered for two-year minimum service life under standard residential use. Parts are sourced for repair, not replacement — write to us when something needs attention.",
  },
  {
    label: "Warranty",
    title: "Twelve months, no questions.",
    body: "A twelve-month manufacturing warranty from date of dispatch, with a courier-paid replacement programme for the first sixty days. Mumbai, made small enough to fix.",
  },
];

/**
 * Care & longevity — a four-card strip for diffuser PDPs. Quiet rules of
 * the road: how to look after the device, what's compatible, how long it
 * lasts, what's covered. Aesop-calm, no icons, no marketing puffery.
 */
export default function CareLongevity() {
  return (
    <section className="section-padding bg-white">
      <Container>
        <Reveal>
          <header className="max-w-2xl mb-14 md:mb-20">
            <SectionLabel number="05" label="Care &amp; longevity" />
            <BigSerifTitle as="h2" size="lg" className="mt-7">
              {"Small rules, *kept loosely.*"}
            </BigSerifTitle>
          </header>
        </Reveal>

        <Reveal>
          <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-line-soft">
            {CARDS.map((card, i) => (
              <li
                key={card.label}
                className={`py-10 md:py-12 md:px-8 border-b border-line-soft ${
                  i < CARDS.length - 1 ? "md:border-r md:border-line-soft" : ""
                } ${i === 0 ? "md:pl-0" : ""}`}
              >
                <p className="text-[10px] tracking-[0.32em] uppercase text-charcoal-soft">
                  <span className="text-clay tabular-nums">0{i + 1}</span>
                  <span className="mx-2 text-clay/40">/</span>
                  {card.label}
                </p>
                <h3 className="font-display font-light mt-6 text-[22px] md:text-[24px] leading-[1.2] tracking-[-0.014em] text-charcoal max-w-[20ch]">
                  {card.title}
                </h3>
                <p className="mt-5 text-[13px] md:text-[14px] leading-[1.85] text-charcoal-soft max-w-[34ch]">
                  {card.body}
                </p>
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
