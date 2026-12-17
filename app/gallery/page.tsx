import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Inside the Upskill Star Institute training kitchens.",
};

export default function GalleryPage() {
  return (
    <Container as="section" className="py-32">
      <h1 className="font-serif text-6xl font-bold">
        Inside Upskill Star <em className="font-normal">Institute.</em>
      </h1>
      <p className="mt-6 max-w-xl text-lg opacity-80">The full gallery is built in a later step.</p>
    </Container>
  );
}
