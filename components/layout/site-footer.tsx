import Link from "next/link";
import Container from "@/components/shared/container";
import Logo from "@/components/shared/logo";
import Monogram from "@/components/shared/monogram";
import NewsletterForm from "@/components/shared/newsletter-form";
import { ImageStripScroll } from "@/components/sensorial";

const COL_SHOP = [
  { label: "All Products", href: "/shop" },
  { label: "Diffusers", href: "/shop?category=diffuser" },
  { label: "Fragrance Oils", href: "/shop?category=oil" },
  { label: "Hotel Credential", href: "/shop?tier=hotel-credential" },
  { label: "Subscribe & Save", href: "/subscriptions" },
];

const COL_BRAND = [
  { label: "About", href: "/about" },
  { label: "Journal", href: "/journal" },
  { label: "For Architects", href: "/for-architects" },
  { label: "Contact", href: "/contact" },
];

const COL_HELP = [
  { label: "FAQ", href: "/faq" },
  { label: "Shipping", href: "/shipping" },
  { label: "Returns", href: "/refund-policy" },
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
];

const SOCIAL = [
  { label: "WhatsApp", href: "https://wa.me/919819345550" },
  { label: "Instagram", href: "https://instagram.com/quinthome" },
  { label: "Email", href: "mailto:semilr@hotmail.com" },
];

// A small image accent strip — sits at the very top of the footer as a
// quiet visual rest, in keeping with the image-led pages above. Square
// cells so the band feels like a printed contact sheet, not a hero.
const FOOTER_STRIP = [
  {
    src: "/brand/mockups/01.jpeg",
    alt: "The wax seal on Quint Home letterhead",
    caption: "The wax seal · 01",
  },
  {
    src: "/brand/mockups/02.jpeg",
    alt: "Embossed Quint Home paper stock",
    caption: "The paper · 02",
  },
  {
    src: "/brand/mockups/03.jpeg",
    alt: "Hand-sealed Quint Home envelope",
    caption: "Hand-sealed · 03",
  },
  {
    src: "/brand/mockups/04.jpeg",
    alt: "Quint Home fabric tag",
    caption: "The tag · 04",
  },
  {
    src: "/brand/mockups/05.jpeg",
    alt: "Lifestyle scene — Quint Home in a considered interior",
    caption: "Air, elevated · 05",
  },
] as const;

/**
 * Site footer — calm, anchored. No moving marquee, no decorative gradient
 * dividers. Just the brand mark, a quiet tagline, an editorial newsletter
 * row, the link architecture, and a hairline-separated legal strip.
 */
export default function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-void text-ivory mt-16">
      {/* ============================================================== */}
      {/* IMAGE ACCENT BAND — a quiet contact-sheet of identity + scene  */}
      {/* mockups, framed by hairlines. Sits above the columns to give   */}
      {/* the footer a visual rest after long, text-heavy pages.         */}
      {/* ============================================================== */}
      <div className="border-y border-ivory/10">
        <Container size="wide" className="py-10 md:py-12">
          <div className="flex items-center justify-between mb-6 md:mb-8">
            <span className="text-[10px] tracking-[0.32em] uppercase text-ivory/55">
              <span className="text-clay">·</span>
              <span className="mx-2 text-clay/40">/</span>
              The marks
            </span>
            <Monogram variant="mist" width={22} className="opacity-50" />
          </div>
          {/*
            Captions are rendered below in a dark-aware row rather than
            passed into ImageStripScroll, whose figcaption is coupled to
            `text-charcoal-soft` (unreadable on void).
          */}
          <ImageStripScroll
            cells={FOOTER_STRIP.map((cell) => ({ src: cell.src, alt: cell.alt }))}
            aspect="square"
            cellWidthLg={180}
          />
          <ul
            role="list"
            className="mt-4 hidden lg:flex gap-3 md:gap-4 text-[10px] tracking-[0.32em] uppercase text-ivory/55"
          >
            {FOOTER_STRIP.map((cell) => (
              <li
                key={cell.caption}
                className="shrink-0 inline-flex items-center gap-2"
                style={{ width: 180 }}
              >
                <span aria-hidden className="h-px w-4 bg-clay/70" />
                <span className="truncate">{cell.caption}</span>
              </li>
            ))}
          </ul>
        </Container>
      </div>

      <Container size="wide" className="pt-20 md:pt-28 pb-12 md:pb-16">
        {/* ============================================================ */}
        {/* TOP — brand mark + tagline + newsletter | link columns       */}
        {/* ============================================================ */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-16 lg:gap-x-16">
          <div className="lg:col-span-6">
            <Link
              href="/"
              aria-label="Quint Home — Home"
              className="block text-ivory hover:text-clay transition-colors"
            >
              <Logo variant="light" width={156} />
            </Link>

            <p className="font-display font-light italic mt-10 text-[26px] md:text-[34px] leading-[1.1] tracking-[-0.014em] text-ivory max-w-md">
              Air, Elevated.
            </p>

            <p className="mt-6 max-w-md text-[13px] md:text-[14px] leading-[1.85] text-ivory/70">
              Hotel-grade home fragrance — designed in Mumbai, made for the
              considered Indian home.
            </p>

            <div className="mt-12 max-w-md">
              <p className="text-[10px] tracking-[0.32em] uppercase text-ivory/55 mb-4">
                <span className="text-clay">·</span>
                <span className="mx-2 text-clay/40">/</span>
                The dispatch
              </p>
              <NewsletterForm variant="dark" placeholder="Your email" />
            </div>
          </div>

          {/* Link columns — right side */}
          <div className="lg:col-span-6 grid grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-10">
            <FooterCol title="Shop" items={COL_SHOP} />
            <FooterCol title="Brand" items={COL_BRAND} />
            <FooterCol title="Help" items={COL_HELP} />
          </div>
        </div>

        {/* ============================================================ */}
        {/* BOTTOM — legal + social strip                                 */}
        {/* ============================================================ */}
        <div className="mt-20 md:mt-28 pt-8 border-t border-ivory/15 flex flex-col gap-6 md:flex-row md:items-end md:justify-between text-[11px] text-ivory/55">
          <div className="flex flex-col gap-1.5">
            <p>© {year} Rusera Lifestyle. All rights reserved.</p>
            <p className="text-ivory/40 tracking-[0.04em]">
              Quint Home<sup className="text-[8px] ml-0.5">®</sup> · Rusera
              Lifestyle · Mumbai · India
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
            {SOCIAL.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="hover:text-ivory transition-colors text-[11px] tracking-[0.04em]"
              >
                {item.label}
              </Link>
            ))}
            <Monogram variant="mist" width={26} className="opacity-60 ml-2" />
          </div>
        </div>
      </Container>
    </footer>
  );
}

function FooterCol({
  title,
  items,
}: {
  title: string;
  items: { label: string; href: string }[];
}) {
  return (
    <div>
      <h3 className="text-[10px] tracking-[0.32em] uppercase text-ivory/55 mb-5">
        {title}
      </h3>
      <ul className="space-y-3 text-[13px]">
        {items.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className="text-ivory/85 hover:text-clay transition-colors"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
