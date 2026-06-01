import Container from "@/components/shared/container";
import Reveal from "@/components/motion/reveal";
import { BigSerifTitle, SectionLabel } from "@/components/sensorial";

type Step = {
  n: string;
  title: string;
  body: string;
};

const STEPS: Step[] = [
  {
    n: "01",
    title: "Choose a scent",
    body: "Nine fragrances, written like places. Start with First Light, or end the day with Temple Dusk.",
  },
  {
    n: "02",
    title: "Set a schedule",
    body: "Morning rise. Evening calm. Two settings, one app. Apple Home and Google Home routines included.",
  },
  {
    n: "03",
    title: "Refill, gently",
    body: "Sixty to one hundred and twenty days per bottle. Subscribe and the next one arrives a week before you'd notice.",
  },
];

/**
 * Section 01 — How it works.
 *
 * Magazine layout: sticky section header on the left rail, three stacked
 * steps on the right with thin hairlines between. Small refined clay
 * numerals — the headline is the title, not the number.
 */
export default function HowItWorks() {
  return (
    <section className="section-padding bg-white">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-14 lg:gap-x-16">
          {/* Header — sticky on desktop, on the left rail */}
          <div className="lg:col-span-5">
            <Reveal>
              <div className="lg:sticky lg:top-32">
                <SectionLabel number="01" label="How it works" />
                <BigSerifTitle as="h2" size="xl" className="mt-7 max-w-md">
                  {"Three quiet decisions. *Set once, forget.*"}
                </BigSerifTitle>
                <p className="mt-7 text-[14px] md:text-[15px] leading-[1.9] text-charcoal-soft max-w-[42ch]">
                  The device is designed to disappear into a routine. Once
                  scheduled, the only decision left is which scent to refill.
                </p>
              </div>
            </Reveal>
          </div>

          {/* Steps — right column, hairline-divided */}
          <ol className="lg:col-span-7 lg:col-start-6 divide-y divide-line-soft">
            {STEPS.map((step, i) => (
              <Reveal key={step.n} delay={i * 0.05}>
                <li className="grid grid-cols-[44px_1fr] gap-5 md:gap-8 py-10 md:py-12 first:pt-0">
                  <span className="font-display text-clay text-[20px] md:text-[22px] leading-none tabular-nums pt-1">
                    {step.n}
                  </span>
                  <div>
                    <h3 className="font-display font-light text-[24px] md:text-[32px] leading-[1.15] tracking-[-0.014em] text-charcoal">
                      {step.title}
                    </h3>
                    <p className="mt-4 max-w-[48ch] text-[14px] md:text-[15px] leading-[1.9] text-charcoal-soft">
                      {step.body}
                    </p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
