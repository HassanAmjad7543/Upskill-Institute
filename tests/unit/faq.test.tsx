import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { FaqSection, fitWidth } from "@/components/sections/faq/FaqSection";
import { faqs } from "@/content/faq";

describe("faq", () => {
  it("opens one question at a time", () => {
    render(<FaqSection />);
    const buttons = screen.getAllByRole("button");
    expect(buttons).toHaveLength(faqs.length);
    expect(buttons[0]).toHaveAttribute("aria-expanded", "true");
    fireEvent.click(buttons[2]);
    expect(buttons[0]).toHaveAttribute("aria-expanded", "false");
    expect(buttons[2]).toHaveAttribute("aria-expanded", "true");
    fireEvent.click(buttons[2]);
    expect(buttons.every((b) => b.getAttribute("aria-expanded") === "false")).toBe(true);
  });

  it("never promises jobs", () => {
    for (const f of faqs) expect(f.a.toLowerCase()).not.toContain("job board");
  });

  it("fits the open bubble to its text", () => {
    expect(fitWidth(200, 600)).toBe(264);
    expect(fitWidth(700, 600)).toBe(600);
  });
});
