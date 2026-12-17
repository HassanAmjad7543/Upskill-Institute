import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { wordmarkSize } from "@/components/layout/footer/fit";
import { Footer } from "@/components/layout/Footer";
import { site } from "@/content/site";

describe("footer", () => {
  it("links pages, socials and WhatsApp", () => {
    render(<Footer />);
    const pages = within(screen.getByRole("navigation", { name: "Pages" })).getAllByRole("link");
    expect(pages.map((a) => a.getAttribute("href"))).toEqual([
      "/#courses",
      "/#how-it-works",
      "/#gallery",
      "/#stories",
      "/#faq",
    ]);
    const contact = within(screen.getByRole("navigation", { name: "Contact" }));
    expect(contact.getByRole("link", { name: site.whatsappNumber })).toHaveAttribute(
      "href",
      expect.stringMatching(/^https:\/\/wa\.me\/971545233740\?text=/),
    );
    expect(screen.getByRole("link", { name: /chat on whatsapp/i })).toHaveAttribute(
      "rel",
      "noopener noreferrer",
    );
    expect(screen.getByRole("img", { name: "Upskill Star" })).toBeInTheDocument();
    expect(screen.queryByText(/jobs?/i)).toBeNull();
  });

  it("sizes the wordmark to its row", () => {
    expect(wordmarkSize(1000, 1200)).toBe(229.2);
    expect(wordmarkSize(0, 1200)).toBeNull();
  });
});
