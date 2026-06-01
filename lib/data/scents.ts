import type { Product } from "@/lib/shopify/types";

/**
 * The 9 signature scents at launch — straight from the Website Brief.
 * Prices: Standard ₹1,499 · Hotel Credential ₹1,999 (100ml).
 */
export const SCENTS: Product[] = [
  {
    id: "scent_first_light",
    handle: "first-light",
    title: "First Light",
    subtitle: "Morning citrus and green",
    description:
      "Fresh citrus and green — the clarity of a considered morning. Bergamot opens onto neroli and a clean cedar base.",
    category: "oil",
    oilTier: "standard",
    mood: "Morning clarity",
    scentNotes: {
      top: ["Bergamot", "Pink Grapefruit"],
      heart: ["Neroli", "Petitgrain"],
      base: ["White Cedar", "Soft Musk"],
    },
    price: { amount: 1499, currencyCode: "INR" },
    images: [
      { url: "/placeholders/oil-first-light.svg", alt: "First Light fragrance oil bottle", width: 1200, height: 1500 },
    ],
    available: true,
  },
  {
    id: "scent_temple_dusk",
    handle: "temple-dusk",
    title: "Temple Dusk",
    subtitle: "Smoky incense and warm wood",
    description:
      "Spiritual depth and meditative calm. Smoky frankincense layered with sandalwood and a quiet vetiver base.",
    category: "oil",
    oilTier: "standard",
    mood: "Meditative calm",
    scentNotes: {
      top: ["Frankincense", "Black Pepper"],
      heart: ["Sandalwood", "Guaiac"],
      base: ["Vetiver", "Amber"],
    },
    price: { amount: 1499, currencyCode: "INR" },
    images: [
      { url: "/placeholders/oil-temple-dusk.svg", alt: "Temple Dusk fragrance oil bottle", width: 1200, height: 1500 },
    ],
    available: true,
  },
  {
    id: "scent_monsoon_earth",
    handle: "monsoon-earth",
    title: "Monsoon Earth",
    subtitle: "Petrichor and warm soil",
    description:
      "Rain on warm Indian soil. Wet leaves, mineral earth, and a green resinous heart.",
    category: "oil",
    oilTier: "standard",
    mood: "Earthen and green",
    scentNotes: {
      top: ["Wet Leaves", "Geosmin"],
      heart: ["Vetiver", "Patchouli"],
      base: ["Mineral Earth", "Oakmoss"],
    },
    price: { amount: 1499, currencyCode: "INR" },
    images: [
      { url: "/placeholders/oil-monsoon-earth.svg", alt: "Monsoon Earth fragrance oil bottle", width: 1200, height: 1500 },
    ],
    available: true,
  },
  {
    id: "scent_petrichor",
    handle: "petrichor",
    title: "Petrichor",
    subtitle: "Rain on earth — the Indian memory",
    description:
      "The iconic Indian sensory memory: dust, the first rain, a green hush before everything turns.",
    category: "oil",
    oilTier: "standard",
    mood: "Nostalgic and grounding",
    scentNotes: {
      top: ["First Rain", "Dust"],
      heart: ["Green Leaf", "Iris"],
      base: ["Wet Stone", "Soft Wood"],
    },
    price: { amount: 1499, currencyCode: "INR" },
    images: [
      { url: "/placeholders/oil-petrichor.svg", alt: "Petrichor fragrance oil bottle", width: 1200, height: 1500 },
    ],
    available: true,
  },
  {
    id: "scent_drawing_room",
    handle: "the-drawing-room",
    title: "The Drawing Room",
    subtitle: "Warm woody elegance",
    description:
      "Classic, sophisticated, like a considered interior. Leather, tobacco flower, and a soft amber finish.",
    category: "oil",
    oilTier: "standard",
    mood: "Refined and quiet",
    scentNotes: {
      top: ["Tobacco Flower", "Black Tea"],
      heart: ["Leather", "Tonka"],
      base: ["Amber", "Sandalwood"],
    },
    price: { amount: 1499, currencyCode: "INR" },
    images: [
      { url: "/placeholders/oil-drawing-room.svg", alt: "The Drawing Room fragrance oil bottle", width: 1200, height: 1500 },
    ],
    available: true,
  },
  {
    id: "scent_nordic_suite",
    handle: "the-nordic-suite",
    title: "The Nordic Suite",
    subtitle: "Birch and white musk",
    description:
      "Scandinavian stillness. Clean, cool, almost glacial — birch over white musk and a whisper of pine.",
    category: "oil",
    oilTier: "standard",
    mood: "Cool and still",
    scentNotes: {
      top: ["Pine Needle", "Cool Air"],
      heart: ["Birch", "White Tea"],
      base: ["White Musk", "Hinoki"],
    },
    price: { amount: 1499, currencyCode: "INR" },
    images: [
      { url: "/placeholders/oil-nordic-suite.svg", alt: "The Nordic Suite fragrance oil bottle", width: 1200, height: 1500 },
    ],
    available: true,
  },
  {
    id: "scent_cote_dazur",
    handle: "cote-dazur",
    title: "Côte d'Azur",
    subtitle: "Mediterranean citrus and sea breeze",
    description:
      "Sun-drenched warmth on a southern coast. Salt, lemon zest, and warm linen drying in the afternoon.",
    category: "oil",
    oilTier: "standard",
    mood: "Bright and warm",
    scentNotes: {
      top: ["Lemon Zest", "Sea Salt"],
      heart: ["Orange Blossom", "Fig Leaf"],
      base: ["Warm Linen", "Driftwood"],
    },
    price: { amount: 1499, currencyCode: "INR" },
    images: [
      { url: "/placeholders/oil-cote-dazur.svg", alt: "Côte d'Azur fragrance oil bottle", width: 1200, height: 1500 },
    ],
    available: true,
  },
  {
    id: "scent_grand_lobby",
    handle: "grand-lobby-hilton",
    title: "Grand Lobby · Hilton",
    subtitle: "The Hilton lobby signature, for home",
    description:
      "A hotel-credential fragrance recreated for the home. Warm woods, polished citrus, and the quiet certainty of a great lobby.",
    category: "oil",
    oilTier: "hotel-credential",
    credentialBadge: "Hotel Credential",
    mood: "Composed and welcoming",
    scentNotes: {
      top: ["Bergamot", "Mandarin"],
      heart: ["Jasmine", "Magnolia"],
      base: ["Sandalwood", "White Amber"],
    },
    price: { amount: 1999, currencyCode: "INR" },
    images: [
      { url: "/placeholders/oil-grand-lobby.svg", alt: "Grand Lobby · Hilton fragrance oil bottle", width: 1200, height: 1500 },
    ],
    available: true,
  },
  {
    id: "scent_carlton_room",
    handle: "the-carlton-room",
    title: "The Carlton Room",
    subtitle: "Architectural warmth, Ritz-Carlton inspired",
    description:
      "A hotel-credential fragrance — warm, architectural, deliberate. Oud-adjacent woods over soft saffron and rose.",
    category: "oil",
    oilTier: "hotel-credential",
    credentialBadge: "Hotel Credential",
    mood: "Warm and architectural",
    scentNotes: {
      top: ["Saffron", "Cardamom"],
      heart: ["Damask Rose", "Cypriol"],
      base: ["Oud Wood", "Tonka"],
    },
    price: { amount: 1999, currencyCode: "INR" },
    images: [
      { url: "/placeholders/oil-carlton-room.svg", alt: "The Carlton Room fragrance oil bottle", width: 1200, height: 1500 },
    ],
    available: true,
  },
];
