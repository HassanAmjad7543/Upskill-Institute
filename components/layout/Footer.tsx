import { Container } from "@/components/ui/Container";
import { site } from "@/content/site";

/** Footer placeholder. The canvas "Footer F" replaces this in its own step. */
export function Footer() {
  return (
    <footer id="contact" className="border-t border-burgundy/20 bg-ivory">
      <Container className="flex flex-wrap justify-between gap-4 py-10 text-sm">
        <span>© 2026 {site.legal.company}</span>
        <span>{site.legal.note}</span>
      </Container>
    </footer>
  );
}
