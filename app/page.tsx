import { AboutSection } from "@/components/sections/about/AboutSection";
import { ArchBandSection } from "@/components/sections/arch-band/ArchBandSection";
import { CoursesSection } from "@/components/sections/courses/CoursesSection";
import { FaqSection } from "@/components/sections/faq/FaqSection";
import { FinalCallSection } from "@/components/sections/final-call/FinalCallSection";
import { GallerySection } from "@/components/sections/gallery/GallerySection";
import { HeroSection } from "@/components/sections/hero/HeroSection";
import { HowItWorksSection } from "@/components/sections/how-it-works/HowItWorksSection";
import { StoriesSection } from "@/components/sections/stories/StoriesSection";

/** Homepage: sections in the order of the approved canvas wireframe. */
export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ArchBandSection />
      <AboutSection />
      <CoursesSection />
      <HowItWorksSection />
      <GallerySection />
      <StoriesSection />
      <FaqSection />
      <FinalCallSection />
    </>
  );
}
