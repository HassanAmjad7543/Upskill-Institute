import { SplitReveal } from "@/components/motion/SplitReveal";
import { Container } from "@/components/ui/Container";
import { site } from "@/content/site";

/** Hero placeholder that already uses the Apple-style letter reveal. Built for real in its own step. */
export function HeroSection() {
  return (
    <section id="top" aria-labelledby="hero-title" className="bg-ivory pt-40 pb-28">
      <Container>
        <p className="text-sm font-semibold tracking-[0.14em] uppercase">Hands-on courses in Dubai</p>
        <SplitReveal
          as="h1"
          id="hero-title"
          onScroll={false}
          className="mt-6 max-w-5xl font-serif text-[clamp(52px,7.2vw,112px)] leading-[0.95] font-bold tracking-tight"
        >
          {site.tagline}
        </SplitReveal>
      </Container>
    </section>
  );
}
