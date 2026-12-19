/** Gallery: the homepage tunnel and the full gallery page. Photos are placeholders until real class photos arrive. */
export const gallerySection = {
  label: "Gallery",
  title: { before: "See inside our ", em: "kitchens." },
  sub: "Classes, stations and plates, from the first knife cut to graduation day.",
  cta: { label: "Open the gallery", href: "/gallery" },
  tunnel: {
    images: [
      "/gallery/ph-1.png",
      "/gallery/ph-2.png",
      "/gallery/ph-3.png",
      "/gallery/ph-4.png",
      "/gallery/ph-5.png",
    ],
    background: "#FFFFFF",
    lineColor: "#D8BFAF",
    lineOpacity: 55,
    grid: 4,
    speed: 9,
    boost: 30,
  },
} as const;

export const galleryCategories = ["All", "Kitchen", "Pastry", "Coffee", "Service", "Graduation"] as const;
export type GalleryCategory = (typeof galleryCategories)[number];

export type GalleryPhoto = {
  label: string;
  cat: Exclude<GalleryCategory, "All">;
  /** Placeholder height in px, so the masonry grid looks like the real one will. */
  h: number;
  /** Placeholder colour, 0–2. */
  tone: 0 | 1 | 2;
};

export const galleryPage = {
  back: { label: "Back to home", href: "/" },
  label: "Gallery",
  title: { before: "Inside Upskill Star ", em: "Institute." },
  sub: "Classes, kitchens, coffee bars and graduation days. Pick a station to filter.",
  filterLabel: "Filter photos",
  photoWord: "Photo",
  note: "Placeholder photos: real class photos go here.",
} as const;

export const galleryPhotos: readonly GalleryPhoto[] = [
  { label: "Knife skills", cat: "Kitchen", h: 340, tone: 0 },
  { label: "Pastry bench", cat: "Pastry", h: 260, tone: 1 },
  { label: "Latte art", cat: "Coffee", h: 420, tone: 2 },
  { label: "Plating", cat: "Kitchen", h: 300, tone: 0 },
  { label: "Table service", cat: "Service", h: 380, tone: 1 },
  { label: "Graduation day", cat: "Graduation", h: 280, tone: 2 },
  { label: "Bread oven", cat: "Pastry", h: 340, tone: 0 },
  { label: "Espresso bar", cat: "Coffee", h: 260, tone: 1 },
  { label: "Mise en place", cat: "Kitchen", h: 420, tone: 2 },
  { label: "Cake decoration", cat: "Pastry", h: 300, tone: 0 },
  { label: "Fine-dining set-up", cat: "Service", h: 380, tone: 1 },
  { label: "Certificates", cat: "Graduation", h: 280, tone: 2 },
  { label: "Pizza dough", cat: "Kitchen", h: 340, tone: 0 },
  { label: "Milk texturing", cat: "Coffee", h: 260, tone: 1 },
  { label: "Chocolate work", cat: "Pastry", h: 420, tone: 2 },
  { label: "Order taking", cat: "Service", h: 300, tone: 0 },
  { label: "Kitchen line", cat: "Kitchen", h: 380, tone: 1 },
  { label: "Class photo", cat: "Graduation", h: 280, tone: 2 },
  { label: "Burger station", cat: "Kitchen", h: 340, tone: 0 },
  { label: "Tarts and creams", cat: "Pastry", h: 260, tone: 1 },
  { label: "Pour-over", cat: "Coffee", h: 420, tone: 2 },
  { label: "Wine service basics", cat: "Service", h: 300, tone: 0 },
  { label: "Our trainers", cat: "Kitchen", h: 380, tone: 1 },
  { label: "Family and friends", cat: "Graduation", h: 280, tone: 2 },
];

/** Photos shown for a filter chip. */
export function photosFor(cat: GalleryCategory): readonly GalleryPhoto[] {
  return cat === "All" ? galleryPhotos : galleryPhotos.filter((p) => p.cat === cat);
}
