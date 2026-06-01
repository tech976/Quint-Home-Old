/**
 * The Quint Home Journal.
 *
 * Editorial pieces — hotel walkthroughs, fragrance education, and quiet
 * thinking on the spaces we live in. Hand-written, no wellness clichés,
 * no filler. First paragraph of each body renders with a dropcap.
 */
export type JournalPost = {
  slug: string;
  title: string;
  /** 1–2 sentence summary for index cards. */
  excerpt: string;
  /** Short label — "Hotel Stories", "Scent Education", "Smart Home". */
  category: string;
  /** Display string — "6 min read". */
  readingTime: string;
  /** ISO 8601 publish date. */
  publishedAt: string;
  /** Optional editorial cover image. Leave undefined to fall back to a typographic card. */
  coverImage?: string;
  /** Body paragraphs. First paragraph receives a dropcap. Section headings use the prefix "## ". */
  body: string[];
};

export const JOURNAL_POSTS: JournalPost[] = [
  {
    slug: "taj-lake-palace-corridor",
    title: "The corridor at the Taj Lake Palace.",
    excerpt:
      "The moment that started Quint Home — and a closer look at the scent built into the air of Udaipur's most celebrated palace hotel.",
    category: "Hotel Stories",
    readingTime: "6 min read",
    publishedAt: "2026-04-12",
    body: [
      "It was a Wednesday in October, the lake holding the colour of the sky like a thrown silk, and the boatman had already wound back toward the City Palace ghat. The corridor on the first floor of the Taj Lake Palace was empty. There was no incense burning, no flower arrangement in arm's reach, no spray bottle in evidence anywhere. And yet the air, when you stepped into it, was so deliberate it stopped you mid-step.",
      "Our founder stood there for what he later admitted was an embarrassing amount of time. The scent was warm — not sweet, not heavy — with the unmistakable bottom note of aged sandalwood and something paler beneath it, like wet stone after the first rains. It clung to the corners of the corridor in a way perfume cannot. It was, plainly, built into the architecture.",
      "## What the staff said.",
      "He asked, of course. The concierge smiled the polite, practised smile of someone who has been asked this question by a great many guests. The fragrance, she said, was proprietary. She did not say where it came from, what it was called, or how a guest might bring even a trace of it home. The conversation was finished before it began.",
      "This, it turns out, is the standard answer at every great hotel. The Aria in Las Vegas, the Ritz-Carlton in Nusa Dua, the Alila Fort Bishangarh outside Jaipur — same question, same warm dead-end. The scent is the hotel's signature. The recipe lives in a folder on a fragrance house's server, and the diffusion equipment lives in a service corridor most guests will never see.",
      "## The mechanism, briefly.",
      "What does live behind those service doors is a piece of industrial equipment that has very little in common with the diffuser on your bedside table. It is called a cold-air nebulizer. It uses pressurised air — not water, not heat — to atomise pure fragrance oil into a dry mist so fine it disperses through HVAC ducts and stays suspended in the air for hours. There is no dilution. There is no plume of steam. The scent is the scent at full concentration, distributed evenly across thousands of square feet of corridor, lobby, and lounge.",
      "It is, in other words, the opposite of what most of us own. And it is the reason a hotel corridor and a living room — even a beautifully decorated one — feel like they belong to different categories of object.",
      "## The question that became the company.",
      "The corridor question turned out to be the only one worth asking. Why was this technology — and this calibre of fragrance — held exclusively inside the back-of-house of the world's hospitality industry? What would it take to bring it, in good faith, into a home in Bandra or Bangalore or Bhubaneswar? Not a watered-down approximation. The real thing. The same nebulizing mechanism, the same IFRA-compliant oils, the same hours of unhurried diffusion. Just smaller. Quieter. Sitting on a shelf instead of a service corridor.",
      "That is what Quint Home is. The corridor was the first paragraph. The product is the rest of the answer.",
    ],
  },
  {
    slug: "what-is-cold-air-nebulization",
    title: "What cold-air nebulization actually does.",
    excerpt:
      "Why hotels stopped using ultrasonic diffusers a decade ago — and why your home should too. A plain-English look at the mechanism behind hotel-grade scenting.",
    category: "Scent Education",
    readingTime: "7 min read",
    publishedAt: "2026-04-26",
    body: [
      "Most diffusers sold in India today work the same way. You fill a chamber with water, add a few drops of essential oil, and a ceramic disc beneath the water vibrates at ultrasonic frequency. The vibration shatters the surface tension and the oil-water mixture rises as visible mist. It is a charming piece of physics, but it is also the reason your room smells faintly of scent for an hour and then smells of nothing at all.",
      "Cold-air nebulization does not use water. It does not use heat. It uses a small, surprisingly quiet air pump to push compressed air across the narrow neck of a glass venturi tube. The air pulls a thread of pure fragrance oil up the tube and shears it into droplets measured in microns. Those droplets are too small to fall. They drift, suspend, and slowly distribute themselves through the volume of the room — much closer to the way scent behaves in a forest than the way it behaves above a kettle.",
      "## Concentration is the headline.",
      "An ultrasonic diffuser typically runs at five to ten percent oil concentration. The other ninety-plus percent is tap water. A cold-air nebulizer runs at one hundred percent. There is no carrier. This single fact accounts for almost every difference you notice: a richer top note, a longer-lasting heart, the recognisable depth that disappears the moment you dilute a fragrance oil with anything at all.",
      "It is also why the same bottle of oil that lasts six weeks in a nebulizer would not survive a single afternoon in an ultrasonic machine — the dilution ratios are different categories of accounting.",
      "## Room coverage and the falling-droplet problem.",
      "The other thing ultrasonic mist does is fall. Anyone who has run one for a few hours has wiped the wet ring off the surface beneath it. The droplets are too large to stay airborne. They travel a metre, perhaps two, and then gravity does what gravity does. The scent is real, but it is real only in a small radius around the device.",
      "Nebulized droplets are an order of magnitude smaller. They behave more like a gas than a liquid. A single Atelier-class nebulizer will cover five hundred square feet evenly, and a Studio-class unit will cover two hundred. The scent reaches the far wall. It does so without leaving a damp patch on your console table.",
      "## Silence is the underrated feature.",
      "Cold-air nebulizers have moving air, and the better ones have engineered that air to be inaudible past three feet. Ultrasonic units are nominally silent but have a soft, persistent ticking sound from the disc. Once you notice it, you cannot un-notice it. In a bedroom, this matters.",
      "## Why the great hotels switched.",
      "The hospitality industry made the move from ultrasonic to nebulizing equipment some time around 2014, for the reasons above, plus one more: maintenance. Water-based diffusers grow biofilm. The reservoir has to be cleaned weekly, the disc descaled monthly, and the entire unit eventually replaced because mineral scale is unkind to ceramic. A nebulizer has no water and therefore no biofilm. The oil is the cleanser. Maintenance is, essentially, swapping a bottle every six to twelve weeks.",
      "Everything else — the smart-home control, the scheduling, the app — is incidental to the mechanism. The mechanism is the reason hotel-grade fragrance smells the way it does. It is also the reason we built the device the way we did.",
    ],
  },
  {
    slug: "scent-as-the-fourth-smart-home-layer",
    title: "Scent, after lights and music.",
    excerpt:
      "Lighting, sound, and climate have all been folded into the smart home. The fourth sensory layer has finally followed. A short essay on rituals, routines, and the difference between automation and intention.",
    category: "Smart Home",
    readingTime: "5 min read",
    publishedAt: "2026-05-10",
    body: [
      "There is a quiet sequence most considered homes already perform without thinking about it. The lights warm at seven. A playlist starts itself. The air-conditioning eases off a degree. None of this is novel anymore — it is simply how a house with a Hub or a HomePod or a Nest behaves once you have lived with it for a few months. What has been missing, until very recently, is the layer that the great hotels have always understood: scent.",
      "It is the oldest of the sensory layers and the last to be wired in. There is a reason for that. Lighting has switches; sound has speakers; climate has thermostats. Scent has, historically, had nothing but a candle and a person willing to remember to light it. Take the person out of the loop and the layer disappears.",
      "## What the integration actually does.",
      "A Quint Home diffuser appears in Apple Home, Alexa, and Google Home as an accessory like any other. You give it a name, assign it to a room, and from that moment it is addressable in exactly the way a lamp is addressable. You can ask Siri to start the living room. You can schedule the bedroom to wind down at ten. You can fold it into a scene called Evening that already runs your lights and your music, and the scent will start a quiet five minutes before anyone walks in.",
      "This last part is the part the hotels figured out first. Scent has latency. The molecules need a moment to distribute. The lights can come on the instant you cross the threshold; the air cannot. Hospitality scenting is always slightly ahead of the guest. A good routine in a home is the same — it begins before the moment, so the moment arrives complete.",
      "## Rituals, not automations.",
      "The temptation, with any smart-home capability, is to automate everything. We have not found this to be the right move with scent. The point is not to scent the home every waking hour. The point is to mark transitions — the shift from working to cooking, from dinner to reading, from Saturday afternoon to Saturday evening — with an air that recognises the change has happened.",
      "Most of our customers settle, after a month or two, on three routines. Morning, twenty minutes around the time the coffee goes on. Evening, an hour as the lights warm. Weekend long, a slower drift through Sunday afternoon. The diffuser respects the schedule and falls silent when the schedule ends. The house feels intentional in the way a hotel does — not because something is always happening, but because the right thing happens at the right time.",
      "## A small note on voice.",
      "Voice control is the feature people enjoy most in the first week and use least by the third. The schedule is what carries. We mention this only because it is worth setting the routines up properly on day one; the device disappears into the house the better it is configured. That is, in the end, the standard a smart-home accessory ought to meet. You should think about it once, and then forget it, and only notice it when a guest stops in the doorway and asks what the smell is.",
    ],
  },
];

/** Lookup helper. Returns `undefined` for unknown slugs — callers handle 404. */
export function getJournalPost(slug: string): JournalPost | undefined {
  return JOURNAL_POSTS.find((post) => post.slug === slug);
}

/** Two nearest neighbours for the "Continue reading" footer of a post. */
export function getRelatedPosts(slug: string, limit = 2): JournalPost[] {
  const index = JOURNAL_POSTS.findIndex((post) => post.slug === slug);
  if (index === -1) return JOURNAL_POSTS.slice(0, limit);
  const others = JOURNAL_POSTS.filter((_, i) => i !== index);
  return others.slice(0, limit);
}
