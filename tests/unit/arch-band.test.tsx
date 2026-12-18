import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ArchBandSection } from "@/components/sections/arch-band/ArchBandSection";
import { archBand } from "@/content/home";

describe("ArchBandSection", () => {
  it("describes the band for screen readers", () => {
    render(<ArchBandSection />);
    expect(screen.getByRole("img", { name: archBand.label })).toBeInTheDocument();
  });

  it("reveals the running text with the band as it draws", () => {
    const { container } = render(<ArchBandSection />);
    expect(container.querySelector("g[mask='url(#arch-band-mask)']")).not.toBeNull();
  });
});
