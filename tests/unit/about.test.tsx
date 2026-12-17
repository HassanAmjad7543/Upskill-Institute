import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { AboutSection } from "@/components/sections/about/AboutSection";
import { about } from "@/content/home";

describe("AboutSection", () => {
  it("gives screen readers the paragraph once, as plain text", () => {
    const { container } = render(<AboutSection />);
    expect(screen.getByRole("region", { name: about.label })).toHaveAttribute("id", "about");
    expect(screen.getByText(about.text)).toHaveClass("sr-only");
    const visual = container.querySelector('p > span[aria-hidden="true"]');
    expect(visual?.textContent?.replace(/\s+/g, " ").trim()).toBe(about.text);
  });

  it("uses a real apostrophe", () => {
    expect(about.text).toContain("That\u2019s");
    expect(about.text).not.toContain("\\u2019");
  });
});
