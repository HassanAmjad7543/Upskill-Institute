"use client";

import { useState } from "react";
import { galleryCategories, galleryPage, photosFor, type GalleryCategory } from "@/content/gallery";

/** Filter chips and the masonry grid of photos. */
export function GalleryGrid() {
  const [cat, setCat] = useState<GalleryCategory>("All");
  return (
    <>
      <div className="gp-chips" role="group" aria-label={galleryPage.filterLabel}>
        {galleryCategories.map((c) => (
          <button
            key={c}
            className="gp-chip"
            type="button"
            aria-pressed={c === cat}
            onClick={() => setCat(c)}
          >
            {c}
          </button>
        ))}
      </div>
      <div className="gp-grid">
        {photosFor(cat).map((p) => (
          <figure className="gp-item" key={p.label}>
            <div className={`gp-ph gp-tone-${p.tone}`} style={{ height: p.h }}>
              <span>{galleryPage.photoWord}</span>
            </div>
            <figcaption className="gp-cap">
              <b>{p.label}</b>
              <span>{p.cat}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </>
  );
}
