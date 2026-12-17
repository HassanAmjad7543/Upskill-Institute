import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ArchBandSection } from "@/components/sections/arch-band/ArchBandSection";
import { archBand } from "@/content/home";

describe("ArchBandSection", () => {
  it("describes the band for screen readers", () => {
    render(<ArchBandSection />);
    expect(screen.getByRole("img", { name: archBand.label })).toBeInTheDocument();
  });

  it("stays fully drawn and unmasked when motion is off", () => {
    const { container } = render(<ArchBandSection />);
    const wrap = container.querySelector("#arch-band");
    expect(wrap).toHaveAttribute("data-state", "static");
    expect(container.querySelector("g[mask]")).toBeNull();
  });
});
