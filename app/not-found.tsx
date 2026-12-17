import Link from "next/link";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <Container as="section" className="py-40">
      <h1 className="font-serif text-6xl font-bold">
        This page is <em className="font-normal">off the menu.</em>
      </h1>
      <p className="mt-6 text-lg">
        <Link href="/" className="underline underline-offset-4">
          Back to the homepage
        </Link>
      </p>
    </Container>
  );
}
