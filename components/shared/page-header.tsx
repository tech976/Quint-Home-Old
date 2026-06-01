import Container from "@/components/shared/container";
import { SectionLabel } from "@/components/sensorial";

type Props = {
  eyebrow?: string;
  /** Optional two-digit ordinal (e.g. "01") — when paired with `eyebrow`,
   * renders the editorial numbered SectionLabel instead of a plain eyebrow. */
  number?: string;
  title: string;
  intro?: string;
  size?: "default" | "wide" | "narrow" | "editorial";
};

export default function PageHeader({ eyebrow, number, title, intro, size = "narrow" }: Props) {
  return (
    <section className="pt-16 md:pt-24 pb-10">
      <Container size={size}>
        {number && eyebrow ? (
          <SectionLabel number={number} label={eyebrow} />
        ) : eyebrow ? (
          <span className="eyebrow">{eyebrow}</span>
        ) : null}

        <h1 className="display-xl font-display mt-4 max-w-3xl">
          {title}
        </h1>

        {intro ? (
          <p className="mt-6 text-[14px] md:text-[15px] text-charcoal-soft leading-[1.85] max-w-[60ch]">
            {intro}
          </p>
        ) : null}

        <div aria-hidden="true" className="section-divider mt-10 md:mt-12" />
      </Container>
    </section>
  );
}
