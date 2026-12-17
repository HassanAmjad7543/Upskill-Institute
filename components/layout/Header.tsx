import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { site } from "@/content/site";

/** Header placeholder. The kinetic menu (canvas "Menu C") replaces this in its own step. */
export function Header() {
  return (
    <header className="absolute inset-x-0 top-0 z-40">
      <Container className="flex items-center justify-between py-6">
        <Link href="/" className="font-serif text-2xl font-bold" aria-label={`${site.name}, home`}>
          Upskill <em className="font-normal">Star</em>
        </Link>
      </Container>
    </header>
  );
}
