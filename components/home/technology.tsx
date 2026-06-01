import Container from "@/components/shared/container";
import Reveal from "@/components/motion/reveal";
import VideoShowcase from "@/components/effects/video-showcase";
import { FullBleedImage } from "@/components/sensorial";

type Spec = {
  label: string;
  value: string;
  body: string;
};

const SPECS: Spec[] = [
  {
    label: "Concentration",
    value: "70–90%",
    body: "No water dilution. The oil is the oil.",
  },
  {
    label: "Coverage",
    value: "500 sq ft",
    body: "Living rooms and open plans on the flagship.",
  },
  {
    label: "Operation",
    value: "0 dB fan",
    body: "No water gurgle. No fan whir. Safe for bedrooms.",
  },
];

/**
 * Section 06 — The Technology.
 *
 * Dark void band. Leads with a full-bleed macro of the cold-air outlet —
 * the headline and eyebrow sit on the image, not on a paragraph. Below,
 * the operation video runs at 21:9 with a vertical spec strip beside it
 * so the visual carries the column and the type stays caption-scale.
 */
export default function Technology() {
  return (
    <section className="relative bg-void text-ivory overflow-hidden">
      {/* HEADLINE OVER FULL-BLEED MACRO */}
      <Reveal>
        <FullBleedImage
          src="/images/diffusers/atelier/mist-outlet.jpg"
          alt="Macro of the Atelier cold-air mist outlet, fine dry mist catching the light"
          aspect="wide"
          eyebrow="06 / Technology"
          headline="Waterless. *Cold-air.*"
          caption="Quietly precise — built for the rooms you live in"
          overlayAlign="bottom-left"
          dim="strong"
        />
      </Reveal>

      {/* SPECS STRIP + OPERATION VIDEO */}
      <div className="section-padding">
        <Container size="wide">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-10 lg:gap-x-12 items-stretch">
            {/* VERTICAL SPEC STRIP — col-4 */}
            <Reveal>
              <ul className="lg:col-span-4 flex flex-col divide-y divide-ivory/15 border-y border-ivory/20">
                {SPECS.map((spec) => (
                  <li key={spec.label} className="py-8 md:py-10">
                    <p className="text-[10px] tracking-[0.32em] uppercase text-ivory/50">
                      {spec.label}
                    </p>
                    <p className="font-display font-light mt-4 text-[40px] md:text-[56px] leading-[1] tracking-[-0.02em] text-ivory">
                      {spec.value}
                    </p>
                    <p className="mt-4 text-[13px] md:text-[14px] leading-[1.7] text-ivory/65 max-w-xs">
                      {spec.body}
                    </p>
                  </li>
                ))}
              </ul>
            </Reveal>

            {/* OPERATION VIDEO — col-8, 21:9 */}
            <Reveal>
              <div className="lg:col-span-8 lg:col-start-5 flex flex-col gap-6">
                <div className="relative aspect-[21/9] w-full overflow-hidden bg-charcoal">
                  <VideoShowcase
                    mp4="/videos/atelier-operation.mp4"
                    webm="/videos/atelier-operation.webm"
                    poster="/images/atelier-poster.jpg"
                    alt="The Atelier diffuser releasing a fine, dry mist"
                    className="absolute inset-0 h-full w-full"
                  />
                  {/* Soft edge wash */}
                  <div
                    aria-hidden
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background:
                        "linear-gradient(to right, rgba(41,51,41,0.45) 0%, rgba(41,51,41,0.05) 18%, rgba(41,51,41,0.05) 82%, rgba(41,51,41,0.45) 100%), linear-gradient(to bottom, rgba(41,51,41,0.3) 0%, rgba(41,51,41,0.05) 30%, rgba(41,51,41,0.05) 70%, rgba(41,51,41,0.5) 100%)",
                    }}
                  />
                  <div className="absolute top-5 left-5 flex items-center gap-2 text-[10px] tracking-[0.32em] uppercase text-ivory/85">
                    <span aria-hidden className="block h-1.5 w-1.5 rounded-full bg-clay animate-pulse" />
                    Operation · live
                  </div>
                </div>

                {/* Smart-home eyebrow under the video */}
                <p className="text-[10px] tracking-[0.32em] uppercase text-ivory/45">
                  Apple Home · Amazon Alexa · Google Home
                </p>
              </div>
            </Reveal>
          </div>
        </Container>
      </div>
    </section>
  );
}
