/** Student stories. Placeholders until real Google reviews (with written consent) and student photos arrive. */
export const storiesSection = {
  label: "Student stories",
  title: { before: "Students who made ", em: "the move." },
  reviewsLink: {
    label: "Read all Google reviews ([number])",
    href: "#google-reviews",
  },
  carouselLabel: "Student stories",
  prev: "Previous story",
  next: "Next story",
  /** Handwritten hint between the arrows on phones. */
  swipe: "swipe",
} as const;

export type Story = { quote: string; by: string; img: string };

export const stories: readonly Story[] = [
  {
    quote: "[Student quote from a Google review, used with written permission]",
    by: "[Student name], Commis Chef Essentials · Kitchen helper → [Commis chef at employer]",
    img: "/stories/avatar-1.png",
  },
  {
    quote: "[Student quote from a Google review, used with written permission]",
    by: "[Student name], Barista and Specialty Coffee · [Role] → [Barista at café]",
    img: "/stories/avatar-2.png",
  },
  {
    quote: "[Student quote from a Google review, used with written permission]",
    by: "[Student name], Pastry and Bakery Essentials · [Role] → [Role at employer]",
    img: "/stories/avatar-3.png",
  },
  {
    quote: "[Student quote: what changed after the course]",
    by: "[Student name], Professional Waitering · [Role] → [Role at employer]",
    img: "/stories/avatar-4.png",
  },
  {
    quote: "[Student quote: what the trainers were like]",
    by: "[Student name], Chef de Partie Development · [Role] → [Role at employer]",
    img: "/stories/avatar-1.png",
  },
  {
    quote: "[Student quote: how fast they found work]",
    by: "[Student name], Cake Decoration · [Role] → [Role at employer]",
    img: "/stories/avatar-2.png",
  },
  {
    quote: "[Student quote from a Google review, used with written permission]",
    by: "[Student name], International Cuisine · [Role] → [Role at employer]",
    img: "/stories/avatar-3.png",
  },
  {
    quote: "[Student quote: why they picked Upskill Star]",
    by: "[Student name], Household Cooking · [Role] → [Role at employer]",
    img: "/stories/avatar-4.png",
  },
];
