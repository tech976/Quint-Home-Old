import Link from "next/link";
import Container from "@/components/shared/container";
import Reveal from "@/components/motion/reveal";
import NewsletterForm from "@/components/shared/newsletter-form";
import {
  BigSerifTitle,
  EditorialCaption,
  FullBleedImage,
  HoverImageSwap,
  Marquee,
  SectionLabel,
} from "@/components/sensorial";
import { JOURNAL_POSTS, type JournalPost } from "@/lib/data/journal";

export const metadata = {
  title: "Journal",
  description:
    "Notes from rooms you'd like to live in. Hotel scent stories, fragrance education, and quiet thinking on the spaces we live in.",
};

const DATE_FORMATTER = new Intl.DateTimeFormat("en-IN", {
  day: "numeric",
  month: "short",
  year: "numeric",
});

/**
 * Slug → primary cover image. Honours an explicit `coverImage` if present,
 * otherwise falls back to a sensorial-aligned lifestyle scene.
 */
function coverFor(slug: string): string {
  switch (slug) {
    case "taj-lake-palace-corridor":
      return "/images/lifestyle/scene-marble-vase.jpg";
    case "what-is-cold-air-nebulization":
      return "/images/diffusers/atelier/light-on.jpg";
    case "scent-as-the-fourth-smart-home-layer":
      return "/images/lifestyle/scene-console.jpg";
    default:
      return "/images/lifestyle/scene-evening.jpg";
  }
}

/**
 * Slug → secondary (hover) image. A second look at the same world: a
 * mockup, a lit room, an adjacent surface.
 */
function secondaryFor(slug: string): string {
  switch (slug) {
    case "taj-lake-palace-corridor":
      return "/brand/mockups/08.jpg";
    case "what-is-cold-air-nebulization":
      return "/images/diffusers/linen/spill-proof.jpg";
    case "scent-as-the-fourth-smart-home-layer":
      return "/images/lifestyle/scene-evening.jpg";
    default:
      return "/brand/mockups/06.jpg";
  }
}

function postCover(post: JournalPost): string {
  return post.coverImage ?? coverFor(post.slug);
}

function paddedIndex(i: number): string {
  return String(i + 1).padStart(2, "0");
}

export default function JournalPage() {
  const [hero, ...rest] = JOURNAL_POSTS;
  const secondary = rest.slice(0, 2);

  return (
    <>
      {/* ──────────────────────────────────────────────────────────────
         Editorial opener — full-bleed atmospheric scene
         ────────────────────────────────────────────────────────────── */}
      <FullBleedImage
        src="/images/lifestyle/scene-evening.jpg"
        alt="An evening room — lit from within, scented from beyond."
        aspect="wide"
        dim="soft"
        overlayAlign="bottom-left"
        eyebrow="The Dispatch · The Journal"
        headline="Notes from *rooms* you'd like to live in."
        caption="A short dispatch. Once a season."
      />

      {/* ──────────────────────────────────────────────────────────────
         Issue index strip — a hairline + small marquee
         ────────────────────────────────────────────────────────────── */}
      <section className="border-b border-line-soft py-6 md:py-7">
        <Marquee
          variant="eyebrow"
          items={[
            "Scent",
            "Hotels",
            "India",
            "Design",
            "Smart Home",
            "Hospitality",
            "Material",
            "Air",
          ]}
        />
      </section>

      {/* ──────────────────────────────────────────────────────────────
         Featured post — big asymmetric spread
         ────────────────────────────────────────────────────────────── */}
      {hero ? (
        <section className="pt-20 md:pt-28 pb-20 md:pb-32">
          <Container size="wide">
            <Reveal>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-12 lg:gap-x-16 items-start">
                {/* Image — col-7 with hover swap */}
                <div className="lg:col-span-7">
                  <HoverImageSwap
                    href={`/journal/${hero.slug}`}
                    aspect="video"
                    primary={{
                      src: postCover(hero),
                      alt: hero.title,
                    }}
                    secondary={{
                      src: secondaryFor(hero.slug),
                      alt: `${hero.title} — second view`,
                    }}
                    caption="Plate 01 · The lead piece"
                  />
                </div>

                {/* Meta — col-5 */}
                <div className="lg:col-span-5 lg:pt-6">
                  <SectionLabel number="01" label={hero.category} />
                  <BigSerifTitle as="h2" size="xl" className="mt-7">
                    {hero.title}
                  </BigSerifTitle>
                  <p className="mt-7 font-display italic text-[16px] md:text-[18px] leading-[1.65] text-charcoal-soft max-w-[44ch]">
                    {hero.excerpt}
                  </p>

                  <div className="mt-10">
                    <EditorialCaption
                      label={`${hero.readingTime}`}
                      meta={DATE_FORMATTER.format(new Date(hero.publishedAt))}
                    />
                  </div>

                  <Link
                    href={`/journal/${hero.slug}`}
                    className="group mt-10 inline-flex items-center gap-3 text-[11px] tracking-[0.22em] uppercase text-charcoal hover:text-clay transition-colors duration-300"
                  >
                    <span className="inline-block h-px w-8 bg-current transition-all duration-500 group-hover:w-12" />
                    Read
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
            </Reveal>
          </Container>
        </section>
      ) : null}

      {/* ──────────────────────────────────────────────────────────────
         Secondary posts — 2-col image-led grid
         ────────────────────────────────────────────────────────────── */}
      {secondary.length > 0 ? (
        <section className="border-t border-line-soft pt-20 md:pt-28 pb-24 md:pb-32">
          <Container size="wide">
            <div className="mb-14 md:mb-20 grid grid-cols-1 lg:grid-cols-12 gap-y-6 lg:gap-x-12 items-end">
              <div className="lg:col-span-6">
                <Reveal>
                  <SectionLabel number="02" label="Further reading" />
                </Reveal>
                <Reveal delay={0.05}>
                  <BigSerifTitle as="h2" size="lg" className="mt-7">
                    {"From the *archive.*"}
                  </BigSerifTitle>
                </Reveal>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-20">
              {secondary.map((post, i) => (
                <Reveal key={post.slug} delay={i * 0.08}>
                  <article>
                    <HoverImageSwap
                      href={`/journal/${post.slug}`}
                      aspect="video"
                      primary={{
                        src: postCover(post),
                        alt: post.title,
                      }}
                      secondary={{
                        src: secondaryFor(post.slug),
                        alt: `${post.title} — second view`,
                      }}
                    />

                    <Link
                      href={`/journal/${post.slug}`}
                      className="group block mt-6"
                    >
                      <span className="text-[10px] tracking-[0.32em] uppercase text-clay">
                        {paddedIndex(i + 1)} · {post.category}
                      </span>
                      <h3 className="font-display display-lg mt-4 text-charcoal group-hover:text-clay transition-colors duration-300">
                        {post.title}
                      </h3>
                      <p className="mt-4 font-display italic text-[15px] md:text-[16px] leading-[1.7] text-charcoal-soft max-w-[46ch]">
                        {post.excerpt}
                      </p>

                      <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-1 text-[10px] tracking-[0.32em] uppercase text-charcoal-soft">
                        <time dateTime={post.publishedAt}>
                          {DATE_FORMATTER.format(new Date(post.publishedAt))}
                        </time>
                        <span aria-hidden="true" className="text-clay/60">
                          ·
                        </span>
                        <span>{post.readingTime}</span>
                      </div>

                      <span className="mt-8 inline-flex items-center gap-3 text-[11px] tracking-[0.22em] uppercase text-charcoal group-hover:text-clay transition-colors duration-300">
                        <span className="inline-block h-px w-8 bg-current transition-all duration-500 group-hover:w-12" />
                        Read
                        <span aria-hidden="true">→</span>
                      </span>
                    </Link>
                  </article>
                </Reveal>
              ))}
            </div>
          </Container>
        </section>
      ) : null}

      {/* ──────────────────────────────────────────────────────────────
         Subscribe to the dispatch
         ────────────────────────────────────────────────────────────── */}
      <section className="border-t border-line-soft py-24 md:py-32">
        <Container size="narrow">
          <div className="text-center">
            <Reveal>
              <p className="text-[10px] tracking-[0.32em] uppercase text-charcoal-soft">
                Once a season, when there&rsquo;s something to say.
              </p>
            </Reveal>
            <Reveal delay={0.05}>
              <BigSerifTitle as="h2" size="xl" className="mt-7">
                {"Subscribe to *the dispatch.*"}
              </BigSerifTitle>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="mt-10 flex justify-center">
                <NewsletterForm variant="light" placeholder="Your email" />
              </div>
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}
