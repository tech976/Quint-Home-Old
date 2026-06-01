import Container from "@/components/shared/container";
import Reveal from "@/components/motion/reveal";
import {
  BigSerifTitle,
  ImagePair,
  SectionLabel,
} from "@/components/sensorial";

export const metadata = {
  title: "FAQ",
  description:
    "Short answers about the Quint Home device, the oils, orders and shipping, and subscriptions.",
};

type Section = {
  id: string;
  heading: string;
  items: { q: string; a: string }[];
};

const SECTIONS: Section[] = [
  {
    id: "device",
    heading: "The Device",
    items: [
      {
        q: "What is a waterless diffuser?",
        a: "A waterless diffuser uses cold-air nebulization to atomise pure fragrance oil into microscopic particles using air pressure alone — no water, no heat, no steam. The result is a richer scent, larger room coverage, and a much cleaner experience than ultrasonic alternatives.",
      },
      {
        q: "How is it different from a standard ultrasonic diffuser?",
        a: "Ultrasonic diffusers dilute oil in water and produce visible mist. Our cold-air nebulizer keeps the oil pure, atomises it dry, and consistently fills the room over hours — no top-ups, no gurgling, no mineral residue.",
      },
      {
        q: "How do I set up smart-home control?",
        a: "Connect the diffuser to your Wi-Fi via the Quint Home companion app once. From there it works with Apple Home (HomeKit), Amazon Alexa, and Google Home — schedule by time of day, link to scenes, or trigger by voice.",
      },
      {
        q: "Is it safe around children and pets?",
        a: "Yes, when used as directed. No open flame, no heat, no water. Place out of direct reach and follow the safety guidance in the manual.",
      },
    ],
  },
  {
    id: "oils",
    heading: "The Oils",
    items: [
      {
        q: "What is IFRA compliance?",
        a: "IFRA — the International Fragrance Association — sets globally recognised safety standards for fragrance ingredients. Every Quint Home oil is precision-blended within IFRA limits.",
      },
      {
        q: "How long does a bottle last?",
        a: "Approximately 60–120 days, depending on diffuser model, intensity setting, and daily schedule.",
      },
      {
        q: "Can I use Quint Home oils with other diffusers?",
        a: "Our oils are formulated at 70–90% concentration specifically for our cold-air nebulizers. They are not compatible with ultrasonic or reed alternatives.",
      },
    ],
  },
  {
    id: "orders",
    heading: "Orders & Shipping",
    items: [
      {
        q: "Where do you ship?",
        a: "All of India. International shipping is on the roadmap.",
      },
      {
        q: "Do you ship internationally?",
        a: "Not at launch — India only. We will revisit international shipping once the domestic operations have settled.",
      },
      {
        q: "What's the return policy?",
        a: "No-questions-asked returns within 7 days, for unused product in original packaging.",
      },
      {
        q: "How long does delivery take?",
        a: "Most metros within 3–5 business days. Smaller cities within 7. We dispatch from Mumbai every working day.",
      },
    ],
  },
  {
    id: "subscriptions",
    heading: "Subscriptions",
    items: [
      {
        q: "How does Subscribe & Save work?",
        a: "Choose a scent and a refill cadence — typically every 60, 90, or 120 days. The oil ships to your door automatically. You save 10% on every dispatch.",
      },
      {
        q: "Can I pause, swap, or cancel?",
        a: "Yes — at any time, from your account. No call, no questions. Pause for a month, swap the scent, or cancel outright.",
      },
      {
        q: "Will my scent ever change without warning?",
        a: "No. Formulations are versioned. If we improve a blend we tell you in advance, and the old version remains available on request for the lifetime of your subscription.",
      },
    ],
  },
];

// Small editorial image pairs interleaved between accordion groups, keyed by
// the id of the section they come AFTER. The pairs use the brand mockups
// suggested in the brief: 01+06 after Device, 02+09 after Oils, 04+10 after
// Orders. Each pair is small — just a breath of visual rhythm.
type AccentPair = {
  left: { src: string; alt: string; caption: string };
  right: { src: string; alt: string; caption: string };
};

const ACCENT_PAIRS: Record<string, AccentPair> = {
  device: {
    left: {
      src: "/brand/mockups/01.jpeg",
      alt: "Wax-sealed envelope — the brand mark",
      caption: "Plate 01 · Wax seal",
    },
    right: {
      src: "/brand/mockups/06.jpg",
      alt: "Diffuser in a quiet room — the device at home",
      caption: "Plate 06 · The room",
    },
  },
  oils: {
    left: {
      src: "/brand/mockups/02.jpeg",
      alt: "Embossed paper card — the studio mark",
      caption: "Plate 02 · Embossed paper",
    },
    right: {
      src: "/brand/mockups/09.jpg",
      alt: "Diffuser on a sideboard — the oils in use",
      caption: "Plate 09 · In use",
    },
  },
  orders: {
    left: {
      src: "/brand/mockups/04.jpeg",
      alt: "Fabric tag with the Quint Home monogram — packed for dispatch",
      caption: "Plate 04 · Fabric tag",
    },
    right: {
      src: "/brand/mockups/10.jpg",
      alt: "A luxury living room with the diffuser — delivered",
      caption: "Plate 10 · Delivered",
    },
  },
};

export default function FaqPage() {
  return (
    <>
      {/* ──────────────────────────────────────────────────────────────
         A · Editorial opener — quiet, no full-bleed
         ────────────────────────────────────────────────────────────── */}
      <section className="pt-20 md:pt-28 pb-14 md:pb-20">
        <Container size="wide">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-10 lg:gap-x-12 items-end">
            <div className="lg:col-span-8">
              <Reveal>
                <SectionLabel number="01" label="FAQ · Common questions" />
              </Reveal>
              <Reveal delay={0.05}>
                <BigSerifTitle as="h1" size="mega" className="mt-8">
                  {"The *short* answers."}
                </BigSerifTitle>
              </Reveal>
            </div>
            <div className="lg:col-span-4">
              <Reveal delay={0.1}>
                <p className="text-[14px] md:text-[15px] leading-[1.85] text-charcoal-soft max-w-[44ch]">
                  Anything not answered here, write to{" "}
                  <a
                    href="mailto:semilr@hotmail.com"
                    className="text-charcoal hover:text-clay transition-colors underline-offset-4 hover:underline"
                  >
                    semilr@hotmail.com
                  </a>
                  .
                </p>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      {/* ──────────────────────────────────────────────────────────────
         B · Sticky TOC + accordion (with image accents)
         ────────────────────────────────────────────────────────────── */}
      <section className="pb-24 md:pb-32 border-t border-line-soft pt-14 md:pt-20">
        <Container size="wide">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-12 lg:gap-x-16">
            {/* Sticky TOC — col-4 */}
            <aside className="lg:col-span-4">
              <nav
                aria-label="FAQ sections"
                className="lg:sticky lg:top-32"
              >
                <p className="text-[10px] tracking-[0.32em] uppercase text-charcoal-soft mb-6">
                  Sections
                </p>
                <ol className="space-y-4">
                  {SECTIONS.map((section, i) => (
                    <li
                      key={section.id}
                      className="border-t border-line-soft pt-4"
                    >
                      <a
                        href={`#${section.id}`}
                        className="group flex items-baseline gap-4 text-charcoal hover:text-clay transition-colors"
                      >
                        <span className="text-[10px] tracking-[0.32em] uppercase text-clay shrink-0">
                          0{i + 1}
                        </span>
                        <span className="font-display text-[16px] md:text-[18px] leading-[1.25] tracking-[-0.01em]">
                          {section.heading}
                        </span>
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            </aside>

            {/* Accordion column — col-8 */}
            <div className="lg:col-span-8">
              {SECTIONS.map((section, i) => {
                const accent = ACCENT_PAIRS[section.id];
                return (
                  <section
                    key={section.id}
                    id={section.id}
                    className="scroll-mt-32 first:mt-0 mt-20 md:mt-28"
                  >
                    <Reveal>
                      <div className="flex items-baseline gap-4 mb-10 md:mb-12">
                        <span
                          className="font-display text-clay"
                          style={{
                            fontSize: "clamp(28px, 3.5vw, 44px)",
                            lineHeight: 0.9,
                            letterSpacing: "-0.02em",
                          }}
                        >
                          0{i + 1}
                        </span>
                        <BigSerifTitle as="h2" size="lg">
                          {section.heading}
                        </BigSerifTitle>
                      </div>
                    </Reveal>
                    <ul className="border-t border-line">
                      {section.items.map((item) => (
                        <li key={item.q}>
                          <details className="group border-b border-line">
                            <summary className="cursor-pointer list-none flex items-start justify-between gap-6 py-6 md:py-7 hover:text-clay transition-colors">
                              <h3 className="font-display text-[18px] md:text-[22px] leading-[1.25] tracking-[-0.01em] flex-1 pr-4 transition-colors group-open:text-clay">
                                {item.q}
                              </h3>
                              <span
                                aria-hidden="true"
                                className="font-display text-[28px] md:text-[36px] leading-none text-charcoal-soft transition-all duration-300 group-open:text-clay shrink-0 select-none w-8 md:w-10 text-right"
                              >
                                <span className="block group-open:hidden">
                                  +
                                </span>
                                <span className="hidden group-open:block">
                                  −
                                </span>
                              </span>
                            </summary>
                            <p className="pb-7 md:pb-8 pr-12 text-[14px] md:text-[15px] leading-[1.8] text-charcoal-soft max-w-[60ch]">
                              {item.a}
                            </p>
                          </details>
                        </li>
                      ))}
                    </ul>

                    {/* C · small editorial accent between groups */}
                    {accent ? (
                      <Reveal delay={0.1}>
                        <div className="mt-14 md:mt-20 max-w-[640px]">
                          <ImagePair
                            split="equal"
                            aspect="square"
                            left={accent.left}
                            right={accent.right}
                          />
                        </div>
                      </Reveal>
                    ) : null}
                  </section>
                );
              })}
            </div>
          </div>
        </Container>
      </section>

      {/* ──────────────────────────────────────────────────────────────
         D · Closing strip — hairline-bordered footer
         ────────────────────────────────────────────────────────────── */}
      <section className="py-10 md:py-14 border-t border-line-soft">
        <Container size="wide">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-y-3 text-[10px] tracking-[0.32em] uppercase text-charcoal-soft">
            <p>Still have a question?</p>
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
