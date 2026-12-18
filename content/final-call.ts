import { site } from "@/content/site";

/** Final call, variant A: the advisor chat. Three taps (course, batch, contact) then a thank-you. */
export const finalCall = {
  label: "Talk to an advisor",
  title: { before: "Your next job could be in a professional ", em: "kitchen." },
  body: `Tell us your goal. An advisor replies on WhatsApp within ${site.replyMinutes} minutes during working hours, recommends the right course and sends the current fee.`,
  whatsappLabel: "Chat on WhatsApp",
  whatsappMessage: "Hi! I'd like to talk to an advisor about your courses.",
  note: { line1: "A real advisor,", line2: "not a bot." },
  /** Phones: handwritten hint under the course chips, which scroll sideways. */
  swipe: "swipe →",
  advisor: { name: "Upskill advisor", replies: `Usually replies in ${site.replyMinutes} min` },
  stepWord: "STEP",
  intro: "Prefer not to use WhatsApp? No problem. Three quick taps and an advisor will get back to you.",
  q1: "Which course are you curious about?",
  helpChoose: "Help me choose",
  courses: [
    "Commis Chef Essentials",
    "Chef de Partie Development",
    "International Cuisine Fundamentals",
    "Pastry and Bakery Essentials",
    "Cake Decoration and Commercial Baking",
    "Barista and Specialty Coffee",
    "Professional Waitering and F&B Service",
    "Quick-Service Restaurant Cooking",
    "Household Cooking and Private Chef Skills",
    "F&B Cost Control, Inventory and Kitchen Operations",
    "Restaurant and Cloud Kitchen Business Setup",
  ] as const,
  q2: "Good choice. When can you train?",
  batches: [
    { value: "Weekday", small: "Mon\u2013Fri, daytime" },
    { value: "Evening", small: "After work" },
    { value: "Weekend", small: "Sat & Sun" },
  ],
  batchSuffix: " batch",
  q3: "Last one. Where should the advisor reply?",
  fields: {
    name: { label: "Full name", placeholder: "e.g. Aisha Khan" },
    phone: { label: "WhatsApp number", placeholder: "+971 5_ ___ ____" },
    consent: "I agree to be contacted on WhatsApp about courses.",
    privacy: { label: "Privacy policy", href: "#privacy" },
  },
  errors: {
    name: "Please add your name.",
    phone: "Please add a WhatsApp number we can reach.",
    consent: "Please tick the box so the advisor can message you.",
  },
  send: "Send my enquiry",
  small: "Takes 30 seconds. An advisor replies on WhatsApp.",
  change: "Change",
  done: {
    before: "Thanks, ",
    middle: "! WhatsApp has opened with your enquiry about ",
    after: `. Press send and an advisor replies within ${site.replyMinutes} minutes.`,
  },
  reset: "Start again",
} as const;
