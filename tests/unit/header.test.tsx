import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Header } from "@/components/layout/Header";

describe("Header", () => {
  it("links the logo home and lists the homepage sections", () => {
    render(<Header />);
    expect(screen.getByRole("link", { name: /Upskill Star Institute, home/ })).toHaveAttribute("href", "/");
    const nav = within(screen.getByRole("navigation", { name: "Main" }));
    for (const label of ["Courses", "How it works", "Gallery", "Student stories", "FAQ"]) {
      expect(nav.getByRole("link", { name: label })).toBeInTheDocument();
    }
  });

  it("opens WhatsApp in a new tab with the institute number", () => {
    render(<Header />);
    const wa = screen.getByRole("link", { name: /Chat on WhatsApp/ });
    expect(wa.getAttribute("href")).toMatch(/^https:\/\/wa\.me\/971545233740\?text=/);
    expect(wa).toHaveAttribute("target", "_blank");
    expect(wa).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("adds a short phone label that screen readers skip", () => {
    render(<Header />);
    const wa = screen.getByRole("link", { name: "Chat on WhatsApp" });
    const short = within(wa).getByText("WhatsApp", { exact: true });
    expect(short).toHaveAttribute("aria-hidden", "true");
  });
});
