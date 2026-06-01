import Image from "next/image";
import Link from "next/link";
import Container from "@/components/shared/container";
import Reveal from "@/components/motion/reveal";
import NewsletterForm from "@/components/shared/newsletter-form";
import { BigSerifTitle, FullBleedImage } from "@/components/sensorial";
import { JOURNAL_POSTS } from "@/lib/data/journal";

const COVER_IMAGES = [
  "/images/lifestyle/scene-evening.jpg",
  "/images/lifestyle/scene-marble-vase.jpg",
  "/images/lifestyle/scene-zen.jpg",
];

/**
 * Section 07 — Closing.
 *
 * Three journal previews with portrait covers. The closing mantra moves
 * out of the type system and into a full-bleed photograph — a sunlit
 * living room with the brand monogram pressed into the corner — so the
 * page ends on an image, not a sentence. A quiet newsletter row sits
 * between, set as a small caption rather than a banner.
 */
export default function Closing() {
  const posts = JOURNAL_POSTS.slice(0, 3);

  return (
    <>
      <section className="section-padding bg-white">
        <Container>
          <Reveal>
            <header className="max-w-3xl mb-14 md:mb-20">
              <p className="text-[10px] tracking-[0.32em] uppercase text-charcoal-soft">
                <span className="text-clay">07</span>
                <span className="text-clay/40 mx-2">/</span>
                The Journal
              </p>
              <BigSerifTitle as="h2" size="xl" className="mt-7">
                {"Stories from rooms you’d *like to live in.*"}
              </BigSerifTitle>
            </header>
          </Reveal>

          {/* JOURNAL CARDS — image-dominant 4:5 portraits */}
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-x-6 md:gap-x-10 gap-y-12">
            {posts.map((post, i) => (
              <Reveal key={post.slug} delay={i * 0.08}>
                <li>
                  <Link href={`/journal/${post.slug}`} className="group block">
                    <div className="relative aspect-[4/5] w-full overflow-hidden bg-stardust-soft">
                      <Image
                        src={COVER_IMAGES[i] ?? COVER_IMAGES[0]}
                        alt={post.title}
                        fill
                        sizes="(min-width: 768px) 33vw, 100vw"
                        className="object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                      />
                    </div>
                    <p className="mt-5 text-[10px] tracking-[0.32em] uppercase text-clay">
                      {post.category}
                    </p>
                    <h3 className="font-display mt-3 text-[20px] md:text-[24px] leading-[1.2] tracking-[-0.012em] text-charcoal">
                      {post.title}
                    </h3>
                    <p className="mt-3 text-[13px] md:text-[14px] leading-[1.75] text-charcoal-soft max-w-md">
                      {post.excerpt}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-2 text-[10px] tracking-[0.32em] uppercase text-charcoal-soft group-hover:text-clay transition-colors duration-300">
                      Read
                      <span className="transition-transform duration-300 group-hover:translate-x-1">
                        →
                      </span>
                    </span>
                  </Link>
                </li>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      {/* FINAL MOMENT — full-bleed lifestyle with monogram + newsletter row */}
      <section className="relative bg-white">
        <Reveal>
          <div className="relative">
            <FullBleedImage
              src="/brand/mockups/05.jpeg"
              alt="QUINT HOME — sunlit living room, the monogram set quietly into the scene"
              aspect="wide"
              dim="strong"
              imageFocus="center 60%"
            />
            {/* Overlay — monogram + closing mantra */}
            <div className="pointer-events-none absolute inset-0 flex items-end">
              <div className="mx-auto w-full max-w-[1520px] px-6 md:px-10 lg:px-16 pb-14 md:pb-20">
                <div className="grid grid-cols-12 gap-6 md:gap-10 items-end">
                  <div className="col-span-12 md:col-span-7">
                    <p className="text-[10px] tracking-[0.32em] uppercase text-ivory/70">
                      Air, elevated
                    </p>
                    <h2 className="display-mega italic font-light text-ivory mt-5 leading-[0.96]">
                      The <span className="text-clay">room</span> remembers.
                    </h2>
                    <p className="mt-7 text-[10px] tracking-[0.32em] uppercase text-ivory/65">
                      Mumbai · 2026
                    </p>
                  </div>
                  <div className="col-span-12 md:col-span-4 md:col-start-9">
                    {/* Monogram, ivory, set quietly in the corner */}
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 3000 3000"
                      role="img"
                      aria-label="Quint Home monogram"
                      className="text-ivory/85 w-24 md:w-32 lg:w-40 ml-auto"
                      fill="currentColor"
                    >
                      <path d="M2165.55,1005.7c-41.12-117.61-100.49-222.89-176.46-312.92-159.13-188.57-377.28-292.42-614.26-292.42-120.6,0-239.07,26.3-352.12,78.17-54.17,24.86-106.62,55.55-155.88,91.21-48.83,35.36-94.87,75.86-136.84,120.37-85.66,90.85-153.07,196.02-200.37,312.6-49.43,121.83-74.49,250.61-74.49,382.76s21.2,260.07,63.01,379.75c41.09,117.61,100.42,222.89,176.35,312.91,159.05,188.58,377.14,292.43,614.11,292.43,120.6,0,239.08-26.3,352.16-78.17,54.19-24.86,106.65-55.54,155.92-91.21,48.85-35.36,94.91-75.85,136.89-120.36,85.7-90.85,153.16-196.02,200.49-312.6,49.47-121.84,74.55-250.62,74.55-382.77s-21.22-260.07-63.07-379.77ZM1308.61,2240.58c-405.69,0-723.48-375.61-723.48-855.11s361.64-855.13,789.71-855.13c405.87,0,723.8,375.62,723.8,855.13s-361.79,855.11-790.02,855.11Z" />
                      <path d="M2626.73,2322.48c-14.38,24.71-30.69,47.41-49.19,67.39-52.21,56.37-116.22,83.77-195.7,83.77-99.99,0-168.37-40.98-221.73-132.85-3.46-5.95-6.81-12.05-10.07-18.3-33.52-64.22-57.03-143.55-77.5-225.59-7.64-30.59-14.86-61.56-22-92.26-27.04-116.11-52.57-225.77-98.17-313.52-27-51.96-58.41-91.04-96.03-119.47-43.72-33.04-95.24-50.67-153.13-52.43-156.08-4.72-293.84,80.03-400.52,245.7l56.51-1271.87h-129.31l-72.01,1602.78,139.83,1.07c10.16-36.83,40.21-134.91,95.16-230.22,85.27-147.92,188.36-221.11,306.43-217.54,60.37,1.83,101.56,32.3,137.73,101.91,38.06,73.24,61.79,175.16,86.93,283.08,4.86,20.86,9.74,41.83,14.77,62.78,18.66,77.72,39.36,155.19,68.27,225.59,12,29.24,25.43,57.26,40.71,83.57,36.16,62.27,78.74,108.57,130.19,141.56,57.96,37.16,126.57,56.01,203.94,56.01,59.87,0,115.71-11.51,165.96-34.22,46.42-20.97,88.57-51.72,125.27-91.38,38.58-41.7,71.64-93.82,98.72-155.54h-145.06Z" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* QUIET NEWSLETTER ROW — small dispatch under the closing image */}
        <Reveal>
          <Container>
            <div className="py-16 md:py-20 grid grid-cols-1 md:grid-cols-12 gap-y-8 md:gap-x-10 items-start">
              <div className="md:col-span-5">
                <p className="text-[10px] tracking-[0.32em] uppercase text-charcoal-soft">
                  Dispatch
                </p>
                <p className="font-display mt-4 text-[22px] md:text-[28px] leading-[1.25] tracking-[-0.012em] text-charcoal max-w-md">
                  A short dispatch. Once a season.
                </p>
              </div>
              <div className="md:col-span-6 md:col-start-7">
                <NewsletterForm variant="light" />
              </div>
            </div>
          </Container>
        </Reveal>
      </section>
    </>
  );
}
