/**
 * Trust strip — a quiet, printed-feeling credential line.
 *
 * Replaces the older scrolling marquee with a single static row of the
 * most credible signals, hairline-bracketed top and bottom. Tracked
 * uppercase, charcoal-soft — the strip reads like a colophon at the
 * bottom of a magazine cover, not a banner. No animation.
 */
const CREDENTIALS = [
  "IFRA-compliant fragrance oils",
  "Apple Home",
  "Amazon Alexa",
  "Google Home",
  "Free shipping across India",
] as const;

export default function TrustStrip() {
  return (
    <section aria-label="Quint Home credentials" className="relative bg-white">
      <div className="border-y border-line-soft">
        <div className="mx-auto w-full max-w-[1320px] px-6 md:px-10 lg:px-16 py-5 md:py-6">
          <ul
            role="list"
            className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 md:gap-x-10 text-[10px] tracking-[0.32em] uppercase text-charcoal-soft"
          >
            {CREDENTIALS.map((line, i) => (
              <li
                key={line}
                className="inline-flex items-center gap-x-6 md:gap-x-10"
              >
                <span>{line}</span>
                {i < CREDENTIALS.length - 1 ? (
                  <span aria-hidden className="text-clay/50 select-none">
                    ·
                  </span>
                ) : null}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
