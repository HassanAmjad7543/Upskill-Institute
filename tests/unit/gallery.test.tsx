import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { GalleryGrid } from "@/app/gallery/GalleryGrid";
import { GallerySection } from "@/components/sections/gallery/GallerySection";
import { slotAdjacency, tunnelConfig } from "@/components/sections/gallery/tunnel-scene";
import { galleryPhotos, photosFor } from "@/content/gallery";

describe("gallery section", () => {
  it("shows the heading and links to the gallery page", () => {
    render(<GallerySection />);
    expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent("See inside our kitchens.");
    expect(screen.getByRole("link", { name: /open the gallery/i })).toHaveAttribute("href", "/gallery");
  });
});

describe("tunnel helpers", () => {
  it("sizes the tunnel by screen width", () => {
    expect(tunnelConfig(390).tunnelSize).toBe(5);
    expect(tunnelConfig(1024).tunnelSize).toBe(6);
    expect(tunnelConfig(1440)).toEqual({ tunnelSize: 10, fade: 100 });
  });

  it("links each slot only to its neighbours on the same wall", () => {
    const adj = slotAdjacency(4, 4);
    expect(adj).toHaveLength(16);
    expect(adj[0]).toEqual([2]); // first floor column touches the second floor column only
    expect(adj[3]).toEqual([1, 5]); // second ceiling column
    expect(adj[8]).toEqual([10]); // first left-wall row
    for (const [i, list] of adj.entries()) for (const n of list) expect(adj[n]).toContain(i);
  });
});

describe("gallery page grid", () => {
  it("filters photos by station", () => {
    render(<GalleryGrid />);
    expect(screen.getAllByRole("figure")).toHaveLength(galleryPhotos.length);
    fireEvent.click(screen.getByRole("button", { name: "Coffee" }));
    expect(screen.getByRole("button", { name: "Coffee" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getAllByRole("figure")).toHaveLength(photosFor("Coffee").length);
    expect(photosFor("Coffee").every((p) => p.cat === "Coffee")).toBe(true);
  });
});
