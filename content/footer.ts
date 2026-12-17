import { nav } from "@/content/nav";
import { site } from "@/content/site";

/** Footer F. Links that are still placeholders ([brackets] or #anchors) live in content/site.ts. */
export const footer = {
  tagline: { line1: "Hungry for", before: "a ", em: "career?" },
  whatsappLabel: "Chat on WhatsApp",
  whatsappMessage: "Hi! I'd like to know more about your courses.",
  pagesLabel: "Pages",
  pages: nav.filter((n) => n.href !== "/#talk-to-advisor"),
  followLabel: "Follow",
  contactLabel: "Contact",
  visit: { label: "Book a campus visit", message: "Hi! I'd like to book a campus visit." },
  mapLabel: "Open in Maps",
  hours: `Replies: ${site.replyHours}`,
  wordmark: { label: site.name.replace(" Institute", ""), upright: "Upskill", italic: "Star" },
  copyright: `\u00a9 2026 ${site.legal.company} \u00b7 International City, Dubai`,
  legal: [
    { label: "Privacy", href: "#privacy" },
    { label: "Terms", href: "#terms" },
    { label: "Refunds", href: "#refunds" },
  ],
  backToTop: "Back to top",
} as const;
