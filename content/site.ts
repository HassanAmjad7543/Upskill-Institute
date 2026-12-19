/**
 * Site-wide facts. Placeholders in [brackets] are filled in later without touching components.
 * Never put API keys or tokens here: this repository is public.
 */
export const site = {
  name: "Upskill Star Institute",
  description: "Short, hands-on cooking, pastry, coffee and service courses in International City, Dubai.",
  tagline: "From first knife skills to first kitchen job.",
  whatsappNumber: "+971 54 523 3740",
  replyMinutes: "[__]",
  loaderHint: "Plating up your kitchen…",
  replyHours: "[Reply hours]",
  address: {
    line1: "Shop S01, Greece Cluster L12",
    line2: "Warsan First, International City, Dubai",
    mapUrl: "#map",
  },
  socials: [
    { label: "Instagram", href: "#instagram" },
    { label: "TikTok", href: "#tiktok" },
    { label: "Facebook", href: "#facebook" },
    { label: "YouTube", href: "#youtube" },
  ],
  legal: {
    company: "UpskillStar Professional Training Institute L.L.C",
    note: "KHDA-approved training centre",
  },
} as const;
