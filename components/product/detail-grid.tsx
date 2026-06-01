"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import Container from "@/components/shared/container";
import Reveal from "@/components/motion/reveal";
import { SectionLabel } from "@/components/sensorial";
import type { Image as ProductImage } from "@/lib/shopify/types";

type Props = {
  images: ProductImage[];
  title?: string;
};

/**
 * Editorial detail strip — Plate 02. Asymmetric 12-col composition:
 *   • one tall portrait (cols 1–6, rows 1–2)
 *   • two square images stacked alongside (cols 7–12)
 * Falls back gracefully when fewer than 3 images are supplied.
 */
export default function DetailGrid({
  images,
  title = "In detail.",
}: Props) {
  if (images.length === 0) return null;

  const portrait = images[0];
  const sq1 = images[1] ?? images[0];
  const sq2 = images[2] ?? images[1] ?? images[0];

  return (
    <section className="section-padding bg-paper">
      <Container size="wide">
        <Reveal>
          <header className="max-w-xl mb-12 md:mb-16">
            <SectionLabel number="02" label="Plate 02 · In detail" />
            <h2 className="font-display mt-6 display-lg text-charcoal">
              {title}
            </h2>
          </header>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4">
          {/* Portrait — tall */}
          <Reveal direction="up" className="md:col-span-6">
            <DetailTile
              img={portrait}
              ratio="aspect-[3/4]"
              sizes="(min-width: 768px) 50vw, 100vw"
            />
          </Reveal>

          {/* Two squares stacked */}
          <div className="md:col-span-6 grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4 md:auto-rows-fr">
            <Reveal direction="up" delay={0.08}>
              <DetailTile
                img={sq1}
                ratio="aspect-square"
                sizes="(min-width: 768px) 25vw, 100vw"
              />
            </Reveal>
            <Reveal direction="up" delay={0.16}>
              <DetailTile
                img={sq2}
                ratio="aspect-square"
                sizes="(min-width: 768px) 25vw, 100vw"
              />
            </Reveal>
            {/* Caption block fills the remaining cell on lg+ */}
            <Reveal direction="up" delay={0.24} className="md:col-span-2">
              <div className="border-t border-line-soft pt-5 mt-1">
                <span className="eyebrow">Material study</span>
                <p className="mt-3 text-[13px] md:text-[14px] leading-[1.75] text-charcoal-soft max-w-md">
                  Each surface, finish, and joint photographed at scale. Nothing
                  retouched. The object reads the way it sits in the room.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}

function DetailTile({
  img,
  ratio,
  sizes,
}: {
  img: ProductImage;
  ratio: string;
  sizes: string;
}) {
  const reduced = useReducedMotion();
  return (
    <div
      className={`relative w-full overflow-hidden bg-paper border border-line-soft ${ratio}`}
    >
      <motion.div
        initial={false}
        whileHover={reduced ? undefined : { scale: 1.04 }}
        transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0"
      >
        <Image
          src={img.url}
          alt={img.alt}
          fill
          sizes={sizes}
          className="object-cover"
        />
      </motion.div>
    </div>
  );
}
