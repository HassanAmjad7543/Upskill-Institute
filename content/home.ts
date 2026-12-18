/** Homepage copy. Placeholders in [brackets] are filled in later. */
export const hero = {
  eyebrow: "Hands-on courses in Dubai",
  /** The heading, in the canvas layout: two lines on the left, then a right-aligned corner line. */
  heading: {
    lineA: { before: "Learn to ", word: "cook", after: "," },
    lineB: { word1: "bake", middle: " and ", word2: "serve" },
    corner: { line1: "the way Dubai’s", line2: "kitchens work." },
  },
  sub: "Hands-on cooking, pastry, coffee and service courses. Small groups, real kitchen.",
  primaryCta: {
    label: "Chat on WhatsApp",
    /** Shown in the header on phones; the full label stays the link's name for screen readers. */
    short: "WhatsApp",
    message: "Hi! I'd like to know more about your courses.",
  },
  secondaryCta: { label: "Explore courses", href: "#courses" },
  video: {
    label: "Watch a day in our training kitchen",
    ring: "Watch our kitchen · Learn by doing · ",
    href: "#video",
  },
  /** Photo strip under the hero. Real photos replace these placeholders later. */
  photos: [
    { label: "Cold kitchen plate", w: 310, h: 280 },
    { label: "Knife skills", w: 227, h: 230 },
    { label: "Students at the pass", w: 351, h: 320 },
    { label: "Latte art", w: 227, h: 230 },
    { label: "Pastry display", w: 310, h: 290 },
    { label: "Chef portrait", w: 227, h: 230 },
  ],
} as const;

/** Curved burgundy band under the hero; the text runs along it. */
export const archBand = {
  label: "Made by hand. Every great chef started here. Served with heart.",
  before: "Made by hand · ",
  highlight: "Every great chef started here",
  after: " · Served with heart · ",
} as const;

/** "A bit about us": a pinned paragraph that fills in letter by letter as you scroll. */
export const about = {
  label: "A bit about us",
  text:
    "We believe good cooks are made at the stove, not in a classroom. That\u2019s why we keep our groups small " +
    "and our aprons on, so every student gets real hours on a real station. We teach cooking, baking, coffee " +
    "and service from scratch, or make good cooks better.",
  /** Words shown in italic. */
  emphasis: "cooking, baking, coffee and service",
} as const;
