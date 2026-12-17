import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { HeroSection } from "@/components/sections/hero/HeroSection";

describe("HeroSection", () => {
  it("renders the full heading text with a real apostrophe", () => {
    render(<HeroSection />);
    const h1 = screen.getByRole("heading", { level: 1 });
    expect(h1).toHaveTextContent("Learn to cook, bake and serve");
    expect(h1).toHaveTextContent("the way Dubai’s kitchens work.");
    expect(h1.textContent).not.toContain("\\u2019");
    expect(h1.textContent?.replace(/\s+/g, " ")).toContain("serve the way");
  });

  it("has both calls to action and the video badge", () => {
    render(<HeroSection />);
    expect(screen.getByRole("link", { name: /Chat on WhatsApp/ })).toHaveAttribute("target", "_blank");
    expect(screen.getByRole("link", { name: "Explore courses" })).toHaveAttribute("href", "#courses");
    expect(screen.getByRole("link", { name: "Watch a day in our training kitchen" })).toBeInTheDocument();
  });

  it("hides the duplicated photo set from screen readers", () => {
    const { container } = render(<HeroSection />);
    const sets = container.querySelectorAll('[role="region"] > div > div');
    expect(sets).toHaveLength(2);
    expect(sets[1]).toHaveAttribute("aria-hidden", "true");
  });
});
