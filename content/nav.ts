/** Main navigation, in homepage order. Each href is a section id on the homepage. */
export const nav = [
  { label: "Courses", href: "/#courses" },
  { label: "How it works", href: "/#how-it-works" },
  { label: "Gallery", href: "/#gallery" },
  { label: "Student stories", href: "/#stories" },
  { label: "FAQ", href: "/#faq" },
  { label: "Talk to an advisor", href: "/#talk-to-advisor" },
] as const;

export type NavItem = (typeof nav)[number];
