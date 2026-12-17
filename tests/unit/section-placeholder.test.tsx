import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SectionPlaceholder } from "@/components/ui/SectionPlaceholder";

describe("SectionPlaceholder", () => {
  it("renders a labelled section with its anchor id", () => {
    render(<SectionPlaceholder id="faq" label="FAQ" title="Things you might ask." />);
    const section = screen.getByRole("region", { name: "Things you might ask." });
    expect(section).toHaveAttribute("id", "faq");
  });
});
