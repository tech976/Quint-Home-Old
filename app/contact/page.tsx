import Container from "@/components/shared/container";
import Reveal from "@/components/motion/reveal";
import ContactForm from "@/components/contact/contact-form";
import {
  BrandSeal,
  FullBleedImage,
  ImagePair,
} from "@/components/sensorial";

export const metadata = { title: "Contact" };

type ContactRowProps = {
  label: string;
  value: string;
  href?: string;
};

function ContactRow({ label, value, href }: ContactRowProps) {
  return (
    <div className="border-t border-line-soft pt-6">
      <p className="text-[10px] tracking-[0.32em] uppercase text-charcoal-soft">
        {label}
      </p>
      {href ? (
        <a
          href={href}
          className="mt-3 inline-block font-display text-[22px] md:text-[28px] leading-[1.2] tracking-[-0.012em] text-charcoal hover:text-clay transition-colors"
        >
          {value}
        </a>
      ) : (
        <p className="mt-3 font-display text-[22px] md:text-[28px] leading-[1.2] tracking-[-0.012em] text-charcoal">
          {value}
        </p>
      )}
    </div>
  );
}

export default function ContactPage() {
  return (
    <>
      {/* ──────────────────────────────────────────────────────────────
         A · Full-bleed opener — quiet, centred
         ────────────────────────────────────────────────────────────── */}
      <FullBleedImage
        src="/images/lifestyle/scene-marble-vase.jpg"
        alt="A still life on marble — vase, light, slow morning"
        aspect="video"
        dim="soft"
        overlayAlign="center"
        eyebrow="Contact · 01"
        headline="We *answer* every email."
        caption="Mumbai · usually within a day"
      />

      {/* ──────────────────────────────────────────────────────────────
         B · Two-column: contact info (left) + form (right)
         ────────────────────────────────────────────────────────────── */}
      <section className="section-padding">
        <Container size="wide">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-16 lg:gap-x-16 items-start">
            {/* Left col-5 — reach us */}
            <div className="lg:col-span-5">
              <Reveal>
                <p className="text-[10px] tracking-[0.32em] uppercase text-charcoal-soft">
                  <span className="text-clay">02</span>
                  <span className="text-clay/40 mx-2">/</span>
                  Reach us
                </p>
              </Reveal>

              <div className="mt-10 space-y-7">
                <Reveal delay={0.05}>
                  <ContactRow
                    label="Email"
                    value="semilr@hotmail.com"
                    href="mailto:semilr@hotmail.com"
                  />
                </Reveal>
                <Reveal delay={0.08}>
                  <ContactRow
                    label="WhatsApp"
                    value="+91 98193 45550"
                    href="https://wa.me/919819345550"
                  />
                </Reveal>
                <Reveal delay={0.11}>
                  <ContactRow
                    label="Studio"
                    value="Mumbai · by appointment"
                  />
                </Reveal>
              </div>

              <Reveal delay={0.16}>
                <div className="mt-14 max-w-[280px]">
                  <BrandSeal
                    src={2}
                    alt="Embossed Quint Home monogram on warm paper"
                    caption="Plate 02 · The studio mark"
                  />
                </div>
              </Reveal>
            </div>

            {/* Right col-7 — the form */}
            <div className="lg:col-span-7">
              <Reveal>
                <p className="text-[10px] tracking-[0.32em] uppercase text-charcoal-soft">
                  <span className="text-clay">03</span>
                  <span className="text-clay/40 mx-2">/</span>
                  Write to us
                </p>
              </Reveal>
              <div className="mt-10 grid grid-cols-1 md:grid-cols-12">
                <ContactForm />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ──────────────────────────────────────────────────────────────
         C · A quiet lifestyle moment
         ────────────────────────────────────────────────────────────── */}
      <section className="border-t border-line-soft section-padding">
        <Container size="wide">
          <Reveal>
            <ImagePair
              split="equal"
              aspect="tall"
              left={{
                src: "/images/lifestyle/scene-console.jpg",
                alt: "A console moment — the studio in Mumbai",
                caption: "Mumbai · the studio",
              }}
              right={{
                src: "/images/lifestyle/scene-evening.jpg",
                alt: "An interior at dusk — the dispatch hour",
                caption: "The dispatch · once a season",
              }}
            />
          </Reveal>
        </Container>
      </section>
    </>
  );
}
