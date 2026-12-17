/** The five courses featured on the homepage. Links point to course pages that come later. */
export const coursesSection = {
  label: "Our courses",
  title: { before: "Pick your ", em: "station." },
  allCourses: { label: "View all courses", href: "#all-courses" },
  notes: { left: "mise en place", right: "one more shot!" },
} as const;

export type FeaturedCourse = {
  name: string;
  hours: number;
  sub: string;
  tags: readonly string[];
  photo: string;
  href: string;
};

export const featuredCourses: readonly FeaturedCourse[] = [
  {
    name: "Commis Chef Essentials",
    hours: 40,
    sub: "Knife skills, prep and plating",
    tags: ["Kitchen", "Ages 16+"],
    photo: "photo: mise en place",
    href: "#commis-chef",
  },
  {
    name: "Pastry and Bakery Essentials",
    hours: 50,
    sub: "Breads, cakes, tarts and creams",
    tags: ["Pastry", "Ages 16+"],
    photo: "photo: pastry bench",
    href: "#pastry-bakery",
  },
  {
    name: "Barista and Specialty Coffee",
    hours: 30,
    sub: "Espresso, milk and latte art",
    tags: ["Coffee", "Ages 16+"],
    photo: "photo: espresso bar",
    href: "#barista",
  },
  {
    name: "Professional Waitering and F&B Service",
    hours: 40,
    sub: "Table set-up to fine dining",
    tags: ["Service", "Ages 16+"],
    photo: "photo: table service",
    href: "#waitering",
  },
  {
    name: "Household Cooking and Private Chef Skills",
    hours: 40,
    sub: "Family menus and dietary needs",
    tags: ["Private chef", "Ages 21+"],
    photo: "photo: home kitchen",
    href: "#private-chef",
  },
];
