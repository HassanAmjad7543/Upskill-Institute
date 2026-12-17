import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { HowItWorksSection } from "@/components/sections/how-it-works/HowItWorksSection";
import { steps } from "@/content/how-it-works";

describe("HowItWorksSection", () => {
  it("lists the four steps in order, each with a screen-reader step number", () => {
    render(<HowItWorksSection />);
    const items = within(screen.getByRole("list")).getAllByRole("listitem");
    expect(items).toHaveLength(4);
    items.forEach((li, i) => {
      expect(li).toHaveTextContent(`Step ${i + 1}: ${steps[i].note}`);
    });
  });

  it("does not promise jobs", () => {
    const { container } = render(<HowItWorksSection />);
    expect(container.textContent).not.toMatch(/jobs? through|Upskill Hospitality/i);
  });

  it("opens WhatsApp in a new tab", () => {
    render(<HowItWorksSection />);
    const link = screen.getByRole("link", { name: /Start step 1 on WhatsApp/ });
    expect(link.getAttribute("href")).toMatch(/^https:\/\/wa\.me\//);
    expect(link).toHaveAttribute("target", "_blank");
  });
});
