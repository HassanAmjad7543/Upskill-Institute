import type { Metadata } from "next";
import Link from "next/link";
import { galleryPage as g } from "@/content/gallery";
import { GalleryGrid } from "./GalleryGrid";
import "./gallery-page.css";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Inside the Upskill Star Institute training kitchens.",
};

export default function GalleryPage() {
  return (
    <div className="gp-wrap">
      <div className="gp-top">
        <Link className="gp-back" href={g.back.href}>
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
            <path d="M13 8H3M7 4L3 8l4 4" />
          </svg>{" "}
          {g.back.label}
        </Link>
      </div>
      <header className="gp-head">
        <p className="gp-label">{g.label}</p>
        <h1 className="gp-title">
          {g.title.before}
          <em>{g.title.em}</em>
        </h1>
        <p className="gp-sub">{g.sub}</p>
      </header>
      <GalleryGrid />
      <p className="gp-note">{g.note}</p>
    </div>
  );
}
