import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import Container from "@/components/shared/container";
import Monogram from "@/components/shared/monogram";
import Reveal from "@/components/motion/reveal";
import {
  BigSerifTitle,
  EditorialCaption,
  FullBleedImage,
  HoverImageSwap,
  ImagePair,
  PullQuote,
  SectionLabel,
} from "@/components/sensorial";
import {
  JOURNAL_POSTS,
  getJournalPost,
  getRelatedPosts,
  type JournalPost,
} from "@/lib/data/journal";

const DATE_FORMATTER = new Intl.DateTimeFormat("en-IN", {
  day: "numeric",
  month: "long",
  year: "numeric",
});

const SHORT_DATE_FORMATTER = new Intl.DateTimeFormat("en-IN", {
  day: "numeric",
  month: "short",
  year: "numeric",
});

export function generateStaticParams() {
  return JOURNAL_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata(
  { params }: PageProps<"/journal/[slug]">,
): Promise<Metadata> {
  const { slug } = await params;
  const post = getJournalPost(slug);
  if (!post) return { title: "Journal" };
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.publishedAt,
    },
  };
}

/**
 * Slug → primary cover image. Honours an explicit `coverImage` if present.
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
 * Slug → secondary (hover) image. Companion frame for the related grid.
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

type Pair = {
  left: { src: string; alt: string; caption?: string };
  right: { src: string; alt: string; caption?: string };
};

/**
 * Per-slug image-pair sets used as visual breaks between body paragraphs.
 * Picked thematically for each post.
 */
function imagePairsFor(slug: string): Pair[] {
  switch (slug) {
    case "taj-lake-palace-corridor":
      return [
        {
          left: {
            src: "/images/lifestyle/scene-marble-vase.jpg",
            alt: "Marble vase on a sunlit surface.",
            caption: "Plate 02 · Surface, light",
          },
          right: {
            src: "/images/lifestyle/scene-fireplace.jpg",
            alt: "A warm fireplace at dusk.",
            caption: "Plate 03 · The room, warmed",
          },
        },
        {
          left: {
            src: "/brand/mockups/07.jpg",
            alt: "The diffuser, in a room.",
            caption: "Plate 04 · The mechanism",
          },
          right: {
            src: "/images/lifestyle/scene-evening.jpg",
            alt: "Evening corridor with low warm light.",
            caption: "Plate 05 · Evening, indoors",
          },
        },
      ];
    case "what-is-cold-air-nebulization":
      return [
        {
          left: {
            src: "/images/diffusers/atelier/mist-outlet.jpg",
            alt: "Cold-air mist emerging from the nebulizer outlet.",
            caption: "Plate 02 · The mist, close",
          },
          right: {
            src: "/images/diffusers/linen/spill-proof.jpg",
            alt: "Spill-proof oil chamber.",
            caption: "Plate 03 · No water, no wick",
          },
        },
        {
          left: {
            src: "/images/diffusers/atelier/detail-internal.jpg",
            alt: "Internal detail of the venturi mechanism.",
            caption: "Plate 04 · The venturi",
          },
          right: {
            src: "/images/diffusers/atelier/light-on.jpg",
            alt: "The Atelier diffuser, illuminated.",
            caption: "Plate 05 · Atelier, lit",
          },
        },
      ];
    case "scent-as-the-fourth-smart-home-layer":
      return [
        {
          left: {
            src: "/images/lifestyle/scene-console.jpg",
            alt: "A console table at home, lit warm.",
            caption: "Plate 02 · The console",
          },
          right: {
            src: "/images/lifestyle/scene-evening.jpg",
            alt: "Evening, lights warming the room.",
            caption: "Plate 03 · Evening scene",
          },
        },
        {
          left: {
            src: "/images/lifestyle/scene-bedside-sleep.jpg",
            alt: "A quiet bedside as the day ends.",
            caption: "Plate 04 · Bedside, late",
          },
          right: {
            src: "/images/lifestyle/scene-day-night.jpg",
            alt: "The shift from day into night, indoors.",
            caption: "Plate 05 · Day into night",
          },
        },
      ];
    default:
      return [];
  }
}

/**
 * Heuristic: pick a sentence to use as a mid-article pull quote.
 * Returns the index of the body paragraph to lift and the quote text.
 */
function pickPullQuote(
  body: string[],
): { afterIndex: number; quote: string } | null {
  const candidates = body
    .map((p, i) => ({ p, i }))
    .filter(({ p }) => !p.startsWith("## "))
    .filter(({ p }) => p.length > 80 && p.length < 240)
    .filter(({ i }) => i >= 2 && i <= body.length - 2);

  if (candidates.length === 0) return null;
  const middle = candidates[Math.floor(candidates.length / 2)];
  const firstSentence = middle.p.match(/^[^.!?]+[.!?]/);
  const quote = (firstSentence ? firstSentence[0] : middle.p).trim();
  return { afterIndex: middle.i, quote };
}

/**
 * Locate the body paragraph index (in `body`) after which to insert the n-th
 * image-pair. We count only prose paragraphs (skipping `## ` headings) and
 * fire after every 3rd one. Returns one entry per planned pair.
 */
function planImageBreaks(
  body: string[],
  pairs: Pair[],
): Array<{ afterIndex: number; pair: Pair }> {
  if (pairs.length === 0) return [];
  const breaks: Array<{ afterIndex: number; pair: Pair }> = [];
  let proseCounter = 0;
  let pairCursor = 0;
  for (let i = 0; i < body.length; i++) {
    const p = body[i];
    if (p.startsWith("## ")) continue;
    proseCounter += 1;
    // Insert after every 3rd prose paragraph, but not if it's the very last.
    if (proseCounter % 3 === 0 && i < body.length - 1 && pairCursor < pairs.length) {
      breaks.push({ afterIndex: i, pair: pairs[pairCursor] });
      pairCursor += 1;
    }
  }
  return breaks;
}

function postOrdinal(slug: string): string {
  const idx = JOURNAL_POSTS.findIndex((p) => p.slug === slug);
  return String((idx < 0 ? 0 : idx) + 1).padStart(2, "0");
}

export default async function JournalPostPage(
  { params }: PageProps<"/journal/[slug]">,
) {
  const { slug } = await params;
  const post = getJournalPost(slug);
  if (!post) notFound();

  const related = getRelatedPosts(post.slug);
  const publishedLabel = DATE_FORMATTER.format(new Date(post.publishedAt));
  const pullQuote = pickPullQuote(post.body);
  const heroSrc = postCover(post);
  const pairs = imagePairsFor(post.slug);
  const breaks = planImageBreaks(post.body, pairs);
  const breaksByIndex = new Map(breaks.map((b) => [b.afterIndex, b.pair]));
  const ordinal = postOrdinal(post.slug);

  return (
    <article>
      {/* ──────────────────────────────────────────────────────────────
         Eyebrow — return link
         ────────────────────────────────────────────────────────────── */}
      <header className="pt-14 md:pt-20 pb-10 md:pb-14">
        <Container size="wide">
          <Reveal>
            <Link
              href="/journal"
              className="inline-flex items-center gap-3 text-[10px] tracking-[0.32em] uppercase text-charcoal-soft hover:text-clay transition-colors"
            >
              <span aria-hidden="true">←</span> Back to the journal
            </Link>
          </Reveal>
        </Container>

        {/* Title block — narrow editorial column */}
        <Container size="narrow" className="mt-12 md:mt-16">
          <Reveal>
            <SectionLabel number={ordinal} label={post.category} />
          </Reveal>
          <Reveal delay={0.05}>
            <BigSerifTitle as="h1" size="mega" className="mt-8">
              {post.title}
            </BigSerifTitle>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-8 font-display italic text-[16px] md:text-[19px] leading-[1.7] text-charcoal-soft max-w-[58ch]">
              {post.excerpt}
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="mt-10">
              <EditorialCaption
                label={`Quint Home · ${publishedLabel}`}
                meta={post.readingTime}
              />
            </div>
          </Reveal>
        </Container>
      </header>

      {/* ──────────────────────────────────────────────────────────────
         Cover — full-bleed visual breath
         ────────────────────────────────────────────────────────────── */}
      <section className="pb-20 md:pb-28">
        <Reveal>
          <FullBleedImage
            src={heroSrc}
            alt={post.title}
            aspect="wide"
            dim="soft"
          />
        </Reveal>
      </section>

      {/* ──────────────────────────────────────────────────────────────
         Body — narrow editorial column with image breaks
         ────────────────────────────────────────────────────────────── */}
      <section className="pb-20">
        <Container size="editorial">
          <div
            className="text-charcoal-soft"
            style={{
              fontSize: "16px",
              lineHeight: 1.85,
            }}
          >
            {post.body.map((paragraph, i) => {
              const insertPair = breaksByIndex.get(i) ?? null;
              const insertQuote =
                pullQuote && pullQuote.afterIndex === i ? pullQuote.quote : null;
              return (
                <BodyNode
                  key={i}
                  text={paragraph}
                  isFirst={i === 0}
                  insertQuoteAfter={insertQuote}
                  insertPairAfter={insertPair}
                />
              );
            })}
          </div>
        </Container>
      </section>

      {/* ──────────────────────────────────────────────────────────────
         Signature line
         ────────────────────────────────────────────────────────────── */}
      <section className="pb-24 md:pb-32">
        <Container size="narrow">
          <div className="border-t border-line pt-10 flex items-center justify-between gap-6">
            <p className="font-display text-[16px] md:text-[18px] leading-snug tracking-[-0.01em] text-charcoal">
              Quint Home <span className="text-clay">·</span> Mumbai{" "}
              <span className="text-clay">·</span>{" "}
              <span className="text-charcoal-soft">{publishedLabel}</span>
            </p>
            <Monogram variant="dark" width={36} className="shrink-0" />
          </div>
        </Container>
      </section>

      {/* ──────────────────────────────────────────────────────────────
         Continue reading — image-led related grid
         ────────────────────────────────────────────────────────────── */}
      {related.length > 0 && (
        <section className="border-t border-line-soft pt-20 md:pt-28 pb-24 md:pb-32 bg-stardust">
          <Container size="wide">
            <div className="mb-14 md:mb-20 grid grid-cols-1 lg:grid-cols-12 gap-y-6 lg:gap-x-12 items-end">
              <div className="lg:col-span-6">
                <SectionLabel number="02" label="Continue reading" />
                <BigSerifTitle as="h2" size="lg" className="mt-7">
                  {"More from *the journal.*"}
                </BigSerifTitle>
              </div>
              <div className="lg:col-span-4 lg:col-start-9">
                <Link
                  href="/journal"
                  className="inline-flex items-center gap-3 text-[11px] tracking-[0.22em] uppercase text-charcoal hover:text-clay transition-colors group"
                >
                  <span className="inline-block h-px w-8 bg-current transition-all duration-500 group-hover:w-12" />
                  All pieces
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-20">
              {related.map((other) => (
                <RelatedCard key={other.slug} post={other} />
              ))}
            </div>
          </Container>
        </section>
      )}
    </article>
  );
}

/**
 * Body paragraph renderer. Handles `## ` headings as italic-clay big serif,
 * applies a dropcap to the first paragraph, and may insert a pull quote
 * and/or an image pair after a given paragraph.
 */
function BodyNode({
  text,
  isFirst,
  insertQuoteAfter,
  insertPairAfter,
}: {
  text: string;
  isFirst: boolean;
  insertQuoteAfter: string | null;
  insertPairAfter: Pair | null;
}) {
  // Section break — render as italic clay Big Serif Title.
  if (text.startsWith("## ")) {
    return (
      <div className="pt-12 pb-2 first:pt-0">
        <BigSerifTitle as="h2" size="lg">
          {`*${text.slice(3)}*`}
        </BigSerifTitle>
      </div>
    );
  }

  // Paragraph — first one gets a clay serif dropcap.
  const paragraph = isFirst ? (
    <p className="mb-7">
      <span
        aria-hidden="true"
        className="font-display float-left mr-3 mt-1 text-clay"
        style={{
          fontSize: "64px",
          lineHeight: 0.85,
          padding: "0.05em 0.04em 0 0",
        }}
      >
        {text.charAt(0)}
      </span>
      {renderInline(text.slice(1))}
    </p>
  ) : (
    <p className="mb-7">{renderInline(text)}</p>
  );

  return (
    <>
      {paragraph}
      {insertQuoteAfter ? (
        <div className="py-10 md:py-14">
          <PullQuote align="left" className="max-w-none">
            {insertQuoteAfter}
          </PullQuote>
        </div>
      ) : null}
      {insertPairAfter ? (
        <div className="my-14 md:my-20">
          <ImagePair
            left={insertPairAfter.left}
            right={insertPairAfter.right}
            split="equal"
            aspect="square"
          />
        </div>
      ) : null}
    </>
  );
}

/**
 * Very light inline markdown — `**bold**` only.
 */
function renderInline(text: string): ReactNode {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={i} className="font-sans font-semibold text-charcoal">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <span key={i}>{part}</span>;
  });
}

function RelatedCard({ post }: { post: JournalPost }) {
  return (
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
      <Link href={`/journal/${post.slug}`} className="group block mt-6">
        <span className="text-[10px] tracking-[0.32em] uppercase text-clay">
          {post.category}
        </span>
        <h3 className="font-display display-lg mt-4 text-charcoal group-hover:text-clay transition-colors">
          {post.title}
        </h3>
        <p className="mt-4 font-display italic text-[15px] md:text-[16px] leading-[1.7] text-charcoal-soft max-w-[44ch]">
          {post.excerpt}
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-1 text-[10px] tracking-[0.32em] uppercase text-charcoal-soft">
          <time dateTime={post.publishedAt}>
            {SHORT_DATE_FORMATTER.format(new Date(post.publishedAt))}
          </time>
          <span aria-hidden="true" className="text-clay/60">
            ·
          </span>
          <span>{post.readingTime}</span>
        </div>
        <span className="mt-7 inline-flex items-center gap-3 text-[11px] tracking-[0.22em] uppercase text-charcoal group-hover:text-clay transition-colors">
          <span className="inline-block h-px w-8 bg-current transition-all duration-500 group-hover:w-12" />
          Read
          <span aria-hidden="true">→</span>
        </span>
      </Link>
    </article>
  );
}
