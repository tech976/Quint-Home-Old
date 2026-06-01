import Container from "@/components/shared/container";
import Reveal from "@/components/motion/reveal";
import { SectionLabel, SectionNumber } from "@/components/sensorial";

const STEPS = [
  {
    title: "Fill the chamber.",
    body: "Lift the lid, pour the chosen oil to the line. No water, no wick — the device handles the rest.",
  },
  {
    title: "Pair the device.",
    body: "Open the companion app on first power-up. One scan, one network. Two minutes, set aside for setup.",
  },
  {
    title: "Set the schedule.",
    body: "Pick a morning hour, an evening hour, and an intensity. The composition rises and recedes on its own clock.",
  },
  {
    title: "Let it run.",
    body: "The room takes on its scent. Silent operation. No flame, no heat, no daily tending.",
  },
  {
    title: "Refill, or swap.",
    body: "Refill every sixty to one-hundred-twenty days. Change scent by season, or by room — the schedule carries across.",
  },
];

export default function HowToUse() {
  return (
    <section className="section-padding bg-stardust">
      <Container size="wide">
        <Reveal>
          <header className="max-w-xl mb-14 md:mb-20">
            <SectionLabel number="03" label="How to use" />
            <h2 className="font-display mt-6 display-lg text-charcoal">
              Five minutes once. Then leave it alone.
            </h2>
          </header>
        </Reveal>

        <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-x-8 gap-y-12 lg:gap-y-0">
          {STEPS.map((step, i) => (
            <Reveal key={step.title} delay={i * 0.06}>
              <li className="flex flex-col">
                <div className="overflow-hidden">
                  <SectionNumber value={`0${i + 1}`} />
                </div>
                <div className="mt-4 pt-5 border-t border-line">
                  <h3 className="font-display text-[18px] md:text-[19px] leading-[1.2] text-charcoal">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-[13px] leading-[1.7] text-charcoal-soft">
                    {step.body}
                  </p>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}
