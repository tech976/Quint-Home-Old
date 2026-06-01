import type { Product } from "@/lib/shopify/types";

/**
 * Launch diffuser range — five SKUs across entry → premium tiers.
 *
 *   • Studio   — A815   · wall-plug compact         · entry
 *   • Linen    — A974   · fabric-textured cordless  · mid
 *   • Vesper   — A-T370 · bedside cube w/ display   · bedside (mid–premium)
 *   • Atelier  — A-T302 · tabletop tower flagship    · premium
 *   • Voyage   — A326   · portable aluminium tower   · premium portable
 *
 * Brand sequencing on /shop is Atelier-first (flagship) by `tier` then
 * `featured` ordering — see the shop page for the rendering rule.
 */
export const DIFFUSERS: Product[] = [
  {
    id: "diffuser_studio",
    handle: "studio-diffuser",
    title: "Studio",
    subtitle: "Compact wall-plug — for hallways and small rooms",
    description:
      "A discreet plug-in diffuser engineered for entryways, hallways, walk-in closets, and rooms up to 200 sq ft. Rotates to fit any outlet; up to 30 days of scent per refill.",
    category: "diffuser",
    diffuserTier: "entry",
    coverage: "Up to 200 sq ft",
    smartHome: ["apple-home", "alexa", "google-home"],
    price: { amount: 14999, currencyCode: "INR" },
    images: [
      { url: "/brand/mockups/09.jpg", alt: "The Studio diffuser on a bedside table in a sage-panelled bedroom, soft lamplight", width: 1255, height: 1568 },
      { url: "/images/diffusers/studio/scene-3.jpg", alt: "Studio diffuser in a living room with fireplace", width: 2400, height: 1800 },
      { url: "/brand/mockups/08.jpg", alt: "The Studio on a console beside a leather sofa", width: 1255, height: 1568 },
      { url: "/images/diffusers/studio/front.jpg", alt: "Studio diffuser — front view", width: 2200, height: 2200 },
      { url: "/images/diffusers/studio/side.jpg", alt: "Studio diffuser — side view", width: 2200, height: 3300 },
      { url: "/images/diffusers/studio/scene-1.jpg", alt: "Studio diffuser plugged into a warm interior wall", width: 2400, height: 1340 },
      { url: "/images/diffusers/studio/scene-2.jpg", alt: "Studio diffuser beside orchids", width: 2000, height: 1125 },
      { url: "/images/diffusers/studio/front-switch.jpg", alt: "Studio diffuser — front with switch detail", width: 2200, height: 3300 },
      { url: "/images/diffusers/studio/side-switch.jpg", alt: "Studio diffuser — side with switch detail", width: 2200, height: 3300 },
    ],
    available: true,
  },
  {
    id: "diffuser_linen",
    handle: "linen-diffuser",
    title: "Linen",
    subtitle: "Fabric-textured cordless — for living rooms with movement",
    description:
      "A soft, fabric-sleeved cordless cylinder you can move from sideboard to bedside. Spill-proof glass reservoir, removable from the top. Coverage up to 350 sq ft; quiet enough to leave running through dinner.",
    category: "diffuser",
    diffuserTier: "premium",
    coverage: "Up to 350 sq ft",
    smartHome: ["apple-home", "alexa", "google-home"],
    price: { amount: 17999, currencyCode: "INR" },
    images: [
      { url: "/images/diffusers/linen/lifestyle-tea.jpg", alt: "The Linen on a soft tea-table beside pastries, warm amber base aglow", width: 810, height: 1440 },
      { url: "/images/diffusers/linen/in-room.jpg", alt: "The Linen in a sunlit room beside peonies", width: 1920, height: 1080 },
      { url: "/images/diffusers/linen/lifestyle-laid.jpg", alt: "The Linen on a lace tablecloth in soft afternoon light", width: 810, height: 1440 },
      { url: "/images/diffusers/linen/oil-bottle.jpg", alt: "The Linen oil bottle being lifted out from the top", width: 1920, height: 1080 },
      { url: "/images/diffusers/linen/operation.jpg", alt: "The Linen in operation", width: 1920, height: 1080 },
    ],
    available: true,
  },
  {
    id: "diffuser_vesper",
    handle: "vesper-diffuser",
    title: "Vesper",
    subtitle: "Bedside cube with LED display — for evening rooms",
    description:
      "A bedside cube with a soft LED time display, designed for the room you wake in. Touch controls along the top, warm amber glow at the base. Coverage up to 250 sq ft; whisper-silent through the night.",
    category: "diffuser",
    diffuserTier: "premium",
    coverage: "Up to 250 sq ft",
    smartHome: ["apple-home", "alexa", "google-home"],
    price: { amount: 19999, currencyCode: "INR" },
    images: [
      { url: "/images/diffusers/vesper/front.png", alt: "Vesper diffuser — front with LED clock display", width: 600, height: 600 },
      { url: "/images/diffusers/vesper/left-angle.png", alt: "Vesper diffuser — left three-quarter angle", width: 740, height: 525 },
      { url: "/images/diffusers/vesper/right-angle.png", alt: "Vesper diffuser — right three-quarter angle", width: 740, height: 525 },
      { url: "/images/diffusers/vesper/top.png", alt: "Vesper diffuser — top view", width: 740, height: 740 },
      { url: "/images/diffusers/vesper/front-no-light.png", alt: "Vesper diffuser — front, light off", width: 600, height: 600 },
      { url: "/images/diffusers/vesper/left-angle-no-light.png", alt: "Vesper diffuser — left angle, light off", width: 740, height: 525 },
      { url: "/images/diffusers/vesper/right-angle-no-light.png", alt: "Vesper diffuser — right angle, light off", width: 740, height: 525 },
      { url: "/images/diffusers/vesper/cutout.png", alt: "Vesper diffuser — cutout view", width: 740, height: 740 },
    ],
    available: true,
  },
  {
    id: "diffuser_atelier",
    handle: "atelier-diffuser",
    title: "Atelier",
    subtitle: "Tabletop tower — for living rooms and open plans",
    description:
      "A dual-chamber waterless nebulizing diffuser for spaces up to 500+ sq ft. Two amber oil bottles live within a sculpted cream tower, finished with a warm champagne base light. App-controlled. Silent. Designed to sit on a shelf — not hide.",
    category: "diffuser",
    diffuserTier: "premium",
    coverage: "Up to 500+ sq ft",
    smartHome: ["apple-home", "alexa", "google-home"],
    price: { amount: 22999, currencyCode: "INR" },
    images: [
      { url: "/images/diffusers/atelier/light-on.jpg", alt: "Atelier diffuser illuminated, base aglow", width: 2200, height: 2640 },
      { url: "/images/diffusers/atelier/front.jpg", alt: "Atelier diffuser — front", width: 2200, height: 1467 },
      { url: "/images/diffusers/atelier/left-angle.jpg", alt: "Atelier diffuser — three-quarter angle", width: 2200, height: 2640 },
      { url: "/images/diffusers/atelier/right.jpg", alt: "Atelier diffuser — right view", width: 2200, height: 2640 },
      { url: "/images/diffusers/atelier/back.jpg", alt: "Atelier diffuser — back view", width: 2200, height: 2640 },
      { url: "/images/diffusers/atelier/top.jpg", alt: "Atelier diffuser — top view", width: 2200, height: 2200 },
      { url: "/images/diffusers/atelier/side.jpg", alt: "Atelier diffuser — side profile", width: 2200, height: 2640 },
      { url: "/images/diffusers/atelier/body-bottle.jpg", alt: "Atelier tower with its fragrance oil chamber", width: 2200, height: 1467 },
      { url: "/images/diffusers/atelier/body-side-fabric.jpg", alt: "Atelier body — fabric-textured side", width: 2200, height: 2640 },
      { url: "/images/diffusers/atelier/detail-bottles.jpg", alt: "Detail — two amber bottles inside the Atelier", width: 2200, height: 2640 },
      { url: "/images/diffusers/atelier/detail-internal.jpg", alt: "Detail — internal mechanism", width: 2200, height: 2640 },
      { url: "/images/diffusers/atelier/detail-side.jpg", alt: "Detail — side construction", width: 2200, height: 2640 },
      { url: "/images/diffusers/atelier/detail-macro.jpg", alt: "Detail — macro material study", width: 2200, height: 2640 },
      { url: "/images/diffusers/atelier/mist-outlet.jpg", alt: "Detail — mist outlet emitting cold-air diffusion", width: 2200, height: 1467 },
      { url: "/images/diffusers/atelier/panel.jpg", alt: "Detail — capacitive control panel", width: 2200, height: 2640 },
      { url: "/images/diffusers/atelier/buttons.jpg", alt: "Detail — button construction", width: 2200, height: 2200 },
      { url: "/images/diffusers/atelier/power-port.jpg", alt: "Detail — power port", width: 2200, height: 2200 },
      { url: "/images/diffusers/atelier/front-top.jpg", alt: "Atelier diffuser — front-top view", width: 2200, height: 2200 },
    ],
    available: true,
  },
  {
    id: "diffuser_voyage",
    handle: "voyage-diffuser",
    title: "Voyage",
    subtitle: "Portable aluminium tower — for the rooms you visit",
    description:
      "An aerospace-grade aluminium cylinder, cordless, with a 100-hour lithium battery. Designed for the rooms you don't live in — a hotel suite, a weekend home, a studio that isn't yours. Available in Black, Gold, and Silver.",
    category: "diffuser",
    diffuserTier: "premium",
    coverage: "Up to 400 sq ft",
    smartHome: ["apple-home", "alexa", "google-home"],
    price: { amount: 24999, currencyCode: "INR" },
    images: [
      { url: "/images/diffusers/voyage/hero-3.jpg", alt: "The Voyage diffuser in gold finish, with an oil refill bottle beside it on a white surface", width: 3840, height: 2160 },
      { url: "/images/diffusers/voyage/hero-4.jpg", alt: "Two hands placing an oil bottle into the Voyage diffuser", width: 3840, height: 2160 },
      { url: "/images/diffusers/voyage/hero-1.jpg", alt: "The Voyage diffuser — knurled aluminium top, macro detail", width: 3840, height: 2160 },
      { url: "/images/diffusers/voyage/gold-machine.jpg", alt: "The Voyage — gold finish with packaging and accessories", width: 2000, height: 1333 },
      { url: "/images/diffusers/voyage/black-machine.jpg", alt: "The Voyage — black finish with packaging and accessories", width: 2000, height: 1333 },
      { url: "/images/diffusers/voyage/silver-machine.jpg", alt: "The Voyage — silver finish with accessories", width: 2000, height: 1333 },
      { url: "/images/diffusers/voyage/silver-detail.jpg", alt: "The Voyage — silver detail and oil reservoir", width: 2000, height: 1333 },
    ],
    available: true,
  },
];
