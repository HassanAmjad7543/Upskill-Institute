import type { Metadata } from "next";
import { Caveat, Inter, Old_Standard_TT } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Loader } from "@/components/motion/Loader";
import { MotionTierProvider } from "@/components/motion/MotionTierProvider";
import { RevealOnScroll } from "@/components/motion/RevealOnScroll";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { site } from "@/content/site";
import { getSiteUrl } from "@/lib/site-url";
import "./globals.css";

const oldStandard = Old_Standard_TT({
  variable: "--font-old-standard",
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: ["600"],
});

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: `${site.name} | Hands-on culinary courses in Dubai`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  // The image itself is app/opengraph-image.png (canvas "OG image", variant B).
  openGraph: {
    type: "website",
    siteName: site.name,
    title: `${site.name} | Hands-on culinary courses in Dubai`,
    description: site.description,
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${oldStandard.variable} ${inter.variable} ${caveat.variable}`}
      suppressHydrationWarning
    >
      <body>
        <Loader />
        <MotionTierProvider>
          <SmoothScroll />
          <RevealOnScroll />
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </MotionTierProvider>
      </body>
    </html>
  );
}
