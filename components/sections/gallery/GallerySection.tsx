import Link from "next/link";
import type { CSSProperties } from "react";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { gallerySection as g } from "@/content/gallery";
import { GalleryTunnel } from "./GalleryTunnel";
import "./gallery.css";

/** Gallery: a 3D tunnel of class photos behind the heading; the button opens the full gallery page. */
export function GallerySection() {
  return (
    <section className="gal" id="gallery" aria-labelledby="gal-title">
      <GalleryTunnel />
      <div className="gal-veil" aria-hidden="true" />
      <div className="gal-in">
        <SplitReveal as="p" className="gal-label" by="words">
          {g.label}
        </SplitReveal>
        <SplitReveal as="h2" className="gal-title" id="gal-title" delay={0.1}>
          {g.title.before}
          <em>{g.title.em}</em>
        </SplitReveal>
        <SplitReveal as="p" className="gal-sub" by="words" delay={0.5}>
          {g.sub}
        </SplitReveal>
        <Link
          className="gal-btn"
          href={g.cta.href}
          data-reveal="fade"
          style={{ "--rd": "0.9s" } as CSSProperties}
        >
          {g.cta.label}{" "}
          <svg
            aria-hidden="true"
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M3 8h10M9 4l4 4-4 4" />
          </svg>
        </Link>
      </div>
    </section>
  );
}
